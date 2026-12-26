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

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  // 1. Primary: Groq Orpheus TTS
  const groqApiKey = process.env.GROQ_API_KEY;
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
  const apiKey = process.env.CARTESIA_API_KEY;

  if (!apiKey) {
    console.error('Neither Groq TTS nor CARTESIA_API_KEY succeeded');
    return res.status(500).json({ error: 'TTS service not configured' });
  }


  try {
    const response = await fetch('https://api.cartesia.ai/tts/bytes', {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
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
}
