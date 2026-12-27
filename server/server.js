import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_INSTRUCTION, previewReply } from './kiran.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize AI provider keys (Groq primary, Gemini fallback)
const groqApiKey = process.env.GROQ_API_KEY;
const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const geminiApiKey = process.env.GEMINI_API_KEY;
let ai = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({ apiKey: geminiApiKey });
}

if (!groqApiKey && !ai) {
  console.warn("WARNING: Neither GROQ_API_KEY nor GEMINI_API_KEY is defined. The assistant will run in simulation mode.");
} else {
  console.log(`AI providers ready — primary: ${groqApiKey ? `Groq (${groqModel})` : 'Gemini'}, fallback: ${groqApiKey && ai ? 'Gemini' : 'none'}`);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    apiConfigured: Boolean(groqApiKey || ai),
    providers: {
      groq: Boolean(groqApiKey),
      gemini: Boolean(ai),
    },
  });
});

// TTS endpoint (Groq Orpheus primary, Cartesia fallback)
app.post('/api/tts', async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  // 1. Primary: Groq Orpheus TTS
  if (groqApiKey) {
    try {
      const groqTtsRes = await fetch('https://api.groq.com/openai/v1/audio/speech', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: process.env.GROQ_TTS_MODEL || 'canopylabs/orpheus-v1-english',
          input: text.slice(0, 1000),
          voice: process.env.GROQ_TTS_VOICE || 'troy',
          response_format: 'wav',
        }),
      });

      if (groqTtsRes.ok) {
        const audioBuffer = await groqTtsRes.arrayBuffer();
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('X-TTS-Provider', 'groq');
        return res.send(Buffer.from(audioBuffer));
      }

      const errText = await groqTtsRes.text().catch(() => '');
      console.warn('Groq TTS failed, falling back to Cartesia:', errText);
    } catch (groqTtsErr) {
      console.warn('Groq TTS error, falling back to Cartesia:', groqTtsErr.message || groqTtsErr);
    }
  }

  // 2. Fallback: Cartesia TTS
  const cartesiaKey = process.env.CARTESIA_API_KEY;
  if (!cartesiaKey) {
    return res.status(500).json({ error: 'TTS service unavailable' });
  }

  try {
    const response = await fetch('https://api.cartesia.ai/tts/bytes', {
      method: 'POST',
      headers: {
        'X-API-Key': cartesiaKey,
        'Cartesia-Version': '2024-06-10',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model_id: 'sonic-3.5',
        transcript: text,
        voice: {
          mode: 'id',
          id: '1259b7e3-cb8a-43df-9446-30971a46b8b0'
        },
        output_format: {
          container: 'mp3',
          sample_rate: 44100
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Cartesia API error response:', errText);
      return res.status(response.status).json({ error: 'Failed to generate speech' });
    }

    const arrayBuffer = await response.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-TTS-Provider', 'cartesia');
    return res.send(Buffer.from(arrayBuffer));
  } catch (error) {
    console.error('Cartesia error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});


// Chat endpoint (streaming)
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Set headers for standard SSE streaming
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Transfer-Encoding', 'chunked');

  // Fallback if neither Groq nor Gemini API key is configured (Simulation mode)
  if (!groqApiKey && !ai) {
    console.log("No AI provider key configured. Simulating response...");

    // Simple simulation logic, written in Kiran's voice
    const reply = 'Kiran AI · Preview mode\n\n' + previewReply(message, history);
    const chunks = reply.split(' ');
    for (let i = 0; i < chunks.length; i++) {
      res.write(chunks[i] + ' ');
      await new Promise(resolve => setTimeout(resolve, 80));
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
  if (ai) {
    try {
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
        contents: contents,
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
    } catch (geminiError) {
      console.error("Gemini fallback API error:", geminiError);
      const errorMsg = geminiError.message || String(geminiError);
      res.write(`Ah, that's on me — both Groq and Gemini hit an error: ${errorMsg}. Try again in a bit?`);
      return res.end();
    }
  }

  res.write("Ah, that's on me — Groq failed and no Gemini fallback key is configured.");
  return res.end();
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Open API endpoint available at http://localhost:${PORT}/api/chat`);
});
