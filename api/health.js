export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const hasGroq = Boolean(process.env.GROQ_API_KEY);
  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  return res.status(200).json({
    status: 'ok',
    apiConfigured: hasGroq || hasGemini,
    providers: {
      groq: hasGroq,
      gemini: hasGemini,
    },
  });
}
