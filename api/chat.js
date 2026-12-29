import { instructionFor, previewReply } from '../server/kiran.js';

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

  const { message, history: prior } = req.body ?? {};
  const history = Array.isArray(prior) ? prior.slice(-8)
    .filter(m => typeof m?.text === 'string' && m.text.trim())
    .map(m => ({ role: m.role, text: m.text.slice(0, 1200) })) : [];

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
  const geminiApiKey = process.env.GEMINI_API_KEY;

  // Set streaming headers
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-transform');
  res.setHeader('X-Accel-Buffering', 'no'); // Important for Vercel streaming

  // Simulation mode if neither Groq nor Gemini key is configured
  if (!groqApiKey && !geminiApiKey) {
    const reply = 'Kiran AI · Preview mode\n\n' + previewReply(message, history);
    return res.end(reply);
  }

  const instruction = instructionFor(message, history);
  let hasStreamed = false;
  let timer;
  let controller;
  const abort = () => controller?.abort();
  res.once('close', abort);
  function beginAttempt(ms) {
    controller = new AbortController();
    timer = setTimeout(abort, ms);
    return controller.signal;
  }
  function write(text) {
    if (!hasStreamed) {
      hasStreamed = true;
      clearTimeout(timer);
      timer = setTimeout(abort, 20000);
    }
    res.write(text);
  }

  // 1. Primary provider: Groq (OpenAI-compatible SSE streaming)
  if (groqApiKey) {
    try {
      const groqMessages = [{ role: 'system', content: instruction }];

      for (const msg of history) {
        groqMessages.push({ role: msg.role === 'user' ? 'user' : 'assistant', content: msg.text });
      }
      groqMessages.push({ role: 'user', content: message });

      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        signal: beginAttempt(4000),
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: groqModel,
          ...(groqModel.startsWith('openai/gpt-oss-') ? { reasoning_effort: 'low' } : {}),
          messages: groqMessages,
          temperature: 0.35,
          max_tokens: 1000,
          stream: true,
        }),
      });

      if (!groqRes.ok || !groqRes.body) {
        await groqRes.body?.cancel();
        throw new Error(`Groq HTTP ${groqRes.status}`);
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
              write(delta);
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
      if (res.destroyed) return;
      console.warn('Groq unavailable:', groqError.message);
      if (hasStreamed) return res.end('\n\n[Reply interrupted. Please try again.]');
    } finally {
      clearTimeout(timer);
    }
  }

  // 2. Fallback provider: Gemini
  if (geminiApiKey) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      if (res.destroyed) return;
      const ai = new GoogleGenAI({ apiKey: geminiApiKey, httpOptions: { retryOptions: { attempts: 1 } } });

      const contents = history.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));
      contents.push({ role: 'user', parts: [{ text: message }] });

      const responseStream = await ai.models.generateContentStream({
        model: process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
        contents,
        config: {
          systemInstruction: instruction,
          abortSignal: beginAttempt(5000),
          temperature: 0.35,
          maxOutputTokens: 1000,
        }
      });

      for await (const chunk of responseStream) {
        if (chunk.text) {
          write(chunk.text);
        }
      }

      if (hasStreamed) return res.end();
    } catch (error) {
      if (res.destroyed) return;
      console.warn('Gemini unavailable:', error.status || error.name);
      if (hasStreamed) return res.end('\n\n[Reply interrupted. Please try again.]');
    } finally {
      clearTimeout(timer);
    }
  }

  return res.status(503).end('Chat temporarily unavailable');
}
