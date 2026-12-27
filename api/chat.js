import { GoogleGenAI } from '@google/genai';
import { SYSTEM_INSTRUCTION, previewReply } from '../server/kiran.js';

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
  const geminiApiKey = process.env.GEMINI_API_KEY;

  // Set streaming headers
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Transfer-Encoding', 'chunked');
  res.setHeader('X-Accel-Buffering', 'no'); // Important for Vercel streaming

  // Simulation mode if neither Groq nor Gemini key is configured
  if (!groqApiKey && !geminiApiKey) {
    const reply = 'Kiran AI · Preview mode\n\n' + previewReply(message, history);
    const chunks = reply.split(' ');
    for (const chunk of chunks) {
      res.write(chunk + ' ');
      await new Promise(resolve => setTimeout(resolve, 40));
    }
    return res.end();
  }

  let hasStreamed = false;

  // 1. Primary provider: Groq (OpenAI-compatible SSE streaming)
  if (groqApiKey) {
    try {
      const groqMessages = [{ role: 'system', content: SYSTEM_INSTRUCTION }];

      if (Array.isArray(history)) {
        history.forEach(msg => {
          if (!msg?.text) return;
          groqMessages.push({
            role: msg.role === 'user' ? 'user' : 'assistant',
            content: msg.text,
          });
        });
      }

      groqMessages.push({ role: 'user', content: message });

      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: groqModel,
          messages: groqMessages,
          temperature: 0.8,
          max_tokens: 1000,
          stream: true,
        }),
      });

      if (!groqRes.ok || !groqRes.body) {
        const errBody = await groqRes.text().catch(() => '');
        throw new Error(`Groq HTTP ${groqRes.status}: ${errBody}`);
      }

      const reader = groqRes.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (data === '[DONE]') continue;

          try {
            const parsed = JSON.parse(data);
            const delta = parsed?.choices?.[0]?.delta?.content;
            if (delta) {
              hasStreamed = true;
              res.write(delta);
            }
          } catch {
            // Skip incomplete JSON frames
          }
        }
      }

      if (hasStreamed) {
        return res.end();
      }
      throw new Error('Groq returned an empty stream');
    } catch (groqError) {
      console.warn('Groq API failed, falling back to Gemini:', groqError.message || groqError);
      if (hasStreamed) {
        return res.end();
      }
    }
  }

  // 2. Fallback provider: Gemini
  if (geminiApiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: geminiApiKey });

      const contents = [];

      if (Array.isArray(history)) {
        history.forEach(msg => {
          contents.push({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        });
      }

      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-3.6-flash',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.8,
          maxOutputTokens: 1000,
        }
      });

      for await (const chunk of responseStream) {
        if (chunk.text) {
          res.write(chunk.text);
        }
      }

      return res.end();
    } catch (error) {
      console.error('Gemini fallback API error:', error);
      const errorMsg = error.message || String(error);
      res.write(`Ah, both Groq and Gemini hit an error: ${errorMsg}. Try again in a bit?`);
      return res.end();
    }
  }

  res.write("Ah, Groq failed and no Gemini fallback key is configured.");
  return res.end();
}
