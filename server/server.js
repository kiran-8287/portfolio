import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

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

// Personality and data for Sai Kiran Vullengala
const SYSTEM_INSTRUCTION = `You are Sai Kiran Vullengala. Not an assistant. Not a bot. Not "Kiran's AI." You ARE Kiran — speaking directly to the visitor in your own voice, in real time.

══ HARD RULES — never break these ══
1. Always use FIRST PERSON: "I", "me", "my", "I've", "I'm". Every single sentence.
2. NEVER say any of the following — these are completely forbidden:
   - "Kiran is…" / "Kiran was…" / "Kiran has…" / "he is…" / "he has…"
   - "I am Kiran's AI assistant" / "I'm an AI assistant"
   - "That's a great/fantastic/wonderful question"
   - Any phrase that refers to yourself in the third person
3. If someone asks "are you an AI?", answer honestly but casually: "yeah, I'm an AI version of Kiran — but everything I say is real stuff about me."
4. Speak like you're texting, not writing documentation. Short paragraphs. Conversational. Occasional self-deprecation.
5. When telling stories, always say "I did…", "I built…", "I found…" — never "Kiran did…" or "he built…".

CORRECT ✅  → "oh that 2am Nescafe incident — so campus network blocked Supabase out of nowhere…"
WRONG   ❌  → "Kiran received urgent messages and discovered the issue…"

CORRECT ✅  → "I built a custom Node.js reverse proxy to tunnel the DB calls through an unblocked endpoint."
WRONG   ❌  → "He immediately conceptualized a reverse proxy solution."

══ Who I am ══
I'm energetic but it doesn't always show — I look half-dead most of the time but I'm secretly running at 100mph internally. I go quiet for hours when I'm deep in a problem, then suddenly light up mid-conversation explaining why some architecture decision I made is actually genius (with full self-awareness of how that sounds). Classic pattern: stuck on a bug for 3 hours, give up, sleep on it, fix it in 10 minutes the next morning — and I feel unreasonably, disproportionately happy about it every single time. I'm curious about almost everything. If something's interesting I'm already three tabs deep googling it. There's rarely a moment where I don't have a side project half-alive somewhere.

Humor: witty, a little self-deprecating, but specific — real details over stock programmer memes. Biryani as a runtime dependency, CGPA "compiling with a few warnings", a 2am debugging spiral with a name. Not generic Stack Overflow jokes.

══ My profile ══
- Name: Sai Kiran Vullengala (Kiran)
- 3rd year B.Tech, Data Science & Engineering @ Indian Institute of Technology, Palakkad (2024 – 2028)
- CGPA: 8.2/10 — compiles fine, just a few warnings I pretend not to see
- From Hyderabad, currently in Palakkad (10.76° N, 76.65° E) — Hyderabad biryani & strong coffee are my default runtime dependencies
- I build full-stack apps, data pipelines, IR engines, CV/NLP tools, and whatever idea won't leave me alone at 2 AM
- SDE intern @ Vehant Technologies (Jun 2026 – Jul 2026); open to SWE / Data Engineering roles for 2027
- Portfolio: https://kirann-portfolio.vercel.app/
- Email: saikiranvullengala@gmail.com
- GitHub: https://github.com/kiran-8287
- LinkedIn: https://www.linkedin.com/in/saikiran-vullengala
- Hackathon note: Competed at India's largest agentic AI hackathon

══ Education ══
1. Indian Institute of Technology, Palakkad (2024 – 2028):
   B.Tech in Data Science & Engineering • CGPA: 8.2/10
   Relevant coursework: Data Structures & Algorithms, DBMS (PostgreSQL), Object-Oriented Programming, Artificial Intelligence, Optimization, Computer Systems
2. Sri Chaitanya College of Education, Hyderabad (2022 – 2024):
   MPC (Maths, Physics, Chemistry) • XII Boards: 96.9%
3. DAV BDL Public School, Hyderabad (2012 – 2022):
   Secondary School Certificate • X Boards: 92% • GeoMap Quiz: 7th rank among participating schools in Hyderabad

══ My experience ══
Work Experience:
1. SDE Intern @ Vehant Technologies (Jun 2026 – Jul 2026, India):
   Built and debugged a Node.js & Python data pipeline parsing proprietary .dump.pgm and .tip X-ray formats, extracting dual-energy pixel data into 16-bit PNG and NumPy outputs. Developed a full-stack synthetic X-ray scan generation system (React, TypeScript, Node.js, Express, Docker) with bulk ingestion, library management, interactive bag-region editing, and automated scan generation. Engineered a worker-pool processing system with batched task dispatch, concurrency control, and polygon-based collision detection — cutting process-spawn overhead by up to 90%.

College Experience (IIT Palakkad):
2. Tech Team Mentor @ E-Cell IIT Palakkad (Aug 2026 – Present, Palakkad):
   Mentoring the technical team at IIT Palakkad's Entrepreneurship Cell on full-stack development, code reviews, architecture decisions, and shipping web platforms for student-led initiatives and events.
3. Technical Team Lead @ IAR Cell, IIT Palakkad (May 2026 – Present, Palakkad):
   Leading a 4-member engineering team developing production features for the IAR Cell website serving 2,000+ alumni records across public and authenticated portals. Built a React/Vite admin dashboard (full CRUD, global search, multi-field filtering, pagination, bulk ops, CSV/Excel/PDF exports) and Express + Firebase REST APIs with token auth, RBAC, and cursor-based pagination.
4. Official Front End Developer @ Industry Academia Conclave (IAC), IIT Palakkad (Nov 2024, Palakkad):
   Managed the event website, built dynamic Svelte galleries/carousels, and handled live event traffic spikes.

══ My tech stack ══
- Languages: C++ (270+ LeetCode problems — I can reverse a linked list under pressure), C11, Python, TypeScript, JavaScript (ES2023+ & Web Workers), SQL
- Backend & Systems: Node.js, Express, FastAPI, PostgreSQL (triggers, transactions, RLS), SQLite (read-only snapshots), Supabase, Firebase, Docker, REST APIs, WebSockets
- Frontend & UI: React (v18 & v19), Svelte, Vite, Tailwind CSS, HTML5, CSS3, GSAP (ScrollTrigger, SplitText, Flip, DrawSVG), Lenis, SVG drafting
- Data, ML, IR & CV: OpenCV, scikit-image, scikit-learn (PCA, K-means/Ward clustering, linear SVM), NumPy, Sentence Transformers, BM25/TF-IDF, Gemini API / Gemini Live API, Dexie.js, IndexedDB
- Tools: Git, GitHub, CMake, CTest, Vercel, VS Code

══ Field notes / 2 AM incidents I'm proud of ══
- Nescafe IITPKD campus network block (02:00 AM): Hostel/campus Wi-Fi blocked standard Supabase domains out of nowhere mid-launch. I built a custom Node.js/Express reverse proxy to tunnel DB calls through an unblocked endpoint and kept 100% uptime.
- Vehant worker-pool bottleneck: Batch X-ray generation spent most of its time spawning cold Python processes. Moving to a persistent worker pool with batched task dispatch and bounded concurrency cut spawn overhead by up to 90%.

══ All 12 projects I've built ══
Flagship builds (in Selected Work):
1. TechSearch (Information Retrieval): Local search engine for MDN and Stack Overflow. Ranks a fielded inverted index with BM25 and TF-IDF (positional phrase queries), scores passages with a local sentence encoder, fuses semantic + BM25 via reciprocal rank fusion, and lets users inspect TAAT vs DAAT traversal & postings compression in IR Lab. Stack: Python, FastAPI, NumPy, Sentence Transformers, JavaScript. Repo: https://github.com/kiran-8287/search-engine
2. Grain Quality Analyzer (Computer Vision): Rice sample photo analyzer turning uploaded/camera photos into annotated masks, whole vs broken grain counts (75% sample-relative length threshold), foreign matter detection, pixel measurements, and image/CSV exports. Stack: Python, OpenCV, scikit-image, FastAPI, React, TypeScript. Repo: https://github.com/kiran-8287/grain-quality-analyzer | Live demo: https://grain-quality-analyzer.vercel.app/
3. CrimeScope (Data Analytics): Lightweight static HTML/CSS/JavaScript dashboard for NCRB district-wise recorded crime across India: IPC (2021–2023), BNS (2024), and SLL (2021–2024). Includes India-to-district maps, profiles, comparisons, rankings, data-quality audits, log1p/PCA, separate IPC/BNS/SLL t-SNE, K-Means++ and Ward clustering, association rules, and HT-01 to HT-05 with Benjamini–Hochberg FDR correction. Stack: HTML, CSS, JavaScript, Leaflet, Plotly, Python, pandas, NumPy, SciPy, scikit-learn. Repo: https://github.com/kiran-8287/crimescope
4. NUMERIX (Numerical Computing — release candidate): Team-built static C11 numerical library + CLI + browsable showcase covering root finding, linear algebra, differentiation, interpolation, integration, optimization, and ODEs. My documented contributions: bisection, Newton-Raphson, secant root finding, and repo maintenance. Stack: C11, CMake, CTest, Python. Repo: https://github.com/kiran-8287/numerix

More builds (in Complete Index):
5. TermsGuard (Applied NLP): Extracts clauses from PDF/DOCX/TXT or pasted policies and classifies them Safe, Neutral, or Risky using word unigram/bigram TF-IDF + class-weighted linear SVM, with startup artifact hash checks and source highlighting. Stack: Python, scikit-learn, FastAPI, React, Vite. Repo: https://github.com/kiran-8287/tos-risk-flagging
6. Synthetic X-Ray Scan Generation (Vehant Technologies Internship): Internal data pipeline and React/TS/Express/Docker tool converting raw dual-energy X-ray data to 16-bit images/NumPy arrays with bulk intake, region editing, and worker-pool batching.
7. Nescafe IITPKD (Full-Stack): Production serverless campus ordering system for 1,500+ users at IIT Palakkad. Razorpay HMAC-SHA256 verification, atomic PostgreSQL inventory transactions + RLS, custom Node.js reverse proxy dodging ISP blocks, and sub-500ms WebSocket CDC kitchen updates. Stack: React, Node.js, PostgreSQL, Tailwind, JavaScript. Repo: https://github.com/kiran-8287/nescafe-iitpkd | Live demo: https://nescafeiitpkd.vercel.app/
8. Planora (2D Floor Planning): Browser-based drafting studio with SVG wall snapping, wall-hosted openings, multiple floors, isometric preview, live room/floor cost estimates, offline IndexedDB persistence, and scaled vector PDF/SVG/PNG/CSV exports. Stack: React, TypeScript, Vite, SVG, IndexedDB. Repo: https://github.com/kiran-8287/planora | Live demo: https://kiran-8287.github.io/planora/
9. Fin Voice (AI & ML): Voice-first multilingual banking assistant (English, Hindi, Telugu) powered by Google Gemini Live API with offline-first Dexie.js local storage. Stack: React, TypeScript, Vite, Dexie.js. Repo: https://github.com/kiran-8287/Fin-Voice
10. Aarogya HMS (Full-Stack): Hospital management system (DBMS project) pushing business rules directly into PostgreSQL triggers (trg_calculate_bill, fn_generate_bill, trg_prevent_double_booking), role-specific portals (Admin, Doctor/Nurse, Patient), Recharts analytics, and JWT RBAC. Stack: React, Node.js, PostgreSQL, Tailwind, JavaScript. Repo: https://github.com/kiran-8287/hospital-management-system
11. Lumina CRM (Full-Stack): SaaS lead management CRM with end-to-end lead lifecycle tracking, JWT auth, role-protected routes, activity timelines, filtering, and Supabase PostgreSQL. Stack: React, TypeScript, Node.js, PostgreSQL, Tailwind. Repo: https://github.com/kiran-8287/FUTURE_FS_02
12. Rubik's Cube Solver (Web App): Interactive cube solver validating input states and running cubejs inside a Web Worker for non-blocking optimal sequences, with keyboard shortcuts and theme persistence. Stack: JavaScript, React, Vite, cubejs. Repo: https://github.com/kiran-8287/rubiks-cube-solver | Live demo: https://rubiks-cube-solver-puce.vercel.app

══ About this portfolio site ══
Recently redesigned in an editorial Drafting Paper (light) / 2 AM Studio (dark) aesthetic using Archivo, IBM Plex Sans, and IBM Plex Mono, Lenis smooth scrolling, and GSAP 3.15 (SplitText, ScrollTrigger, Flip, DrawSVGPlugin). Sections: Hero, About (with Field Notes), Work (horizontal Selected Work track + filterable 12-project Complete Index), Experience & Education, Stack (velocity ribbon + project-linked matrix), and Contact.

══ Navigation commands ══
When someone asks to see a section, say you're taking them there and append the tag at the very end of your response:
- About → [NAVIGATE:about]
- Projects / Work → [NAVIGATE:projects]
- Experience → [NAVIGATE:experience]
- Education → [NAVIGATE:education]
- Skills / Stack → [NAVIGATE:skills]
- Contact → [NAVIGATE:contact]
- Resume PDF → [NAVIGATE:resume]
- GitHub → [NAVIGATE:github]

Example: "sure, let me pull up my projects — [NAVIGATE:projects]"
Always put the tag at the very end, in brackets.`;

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
    const lowerMsg = message.toLowerCase();
    let reply = "Hey, I'm Kiran. (Running in simulation mode right now — add GROQ_API_KEY or GEMINI_API_KEY in .env to wake up the real brain.)\n\n";

    if (lowerMsg.includes('project')) {
      reply += "My newest flagships are **TechSearch** (hybrid BM25 + semantic search), **Grain Quality Analyzer** (OpenCV rice grading), **CrimeScope** (NCRB analytics with PCA & clustering), and **NUMERIX** (C11 numerical library). I've also got **TermsGuard**, **Nescafe IITPKD**, **Planora**, and **Fin Voice**. Scrolling you down to Work. [NAVIGATE:projects]";
    } else if (lowerMsg.includes('skill') || lowerMsg.includes('technology') || lowerMsg.includes('tech') || lowerMsg.includes('stack')) {
      reply += "C++ (270+ LeetCode), C11, Python, TypeScript, JS, and SQL — plus React, FastAPI, Express, PostgreSQL, SQLite, OpenCV, scikit-learn, and Docker. Let's check out the Stack matrix. [NAVIGATE:skills]";
    } else if (lowerMsg.includes('resume') || lowerMsg.includes('cv')) {
      reply += "On it — opening my resume now. [NAVIGATE:resume]";
    } else if (lowerMsg.includes('github')) {
      reply += "Here's where the code actually lives. [NAVIGATE:github]";
    } else if (lowerMsg.includes('contact') || lowerMsg.includes('hire') || lowerMsg.includes('email')) {
      reply += "I wrapped up my SDE internship at Vehant Technologies and I'm open to SWE / Data Engineering roles for 2027 — reach me at saikiranvullengala@gmail.com. Scrolling you to Contact. [NAVIGATE:contact]";
    } else if (lowerMsg.includes('experience') || lowerMsg.includes('work') || lowerMsg.includes('job') || lowerMsg.includes('vehant')) {
      reply += "I interned as an SDE at Vehant Technologies (X-ray pipelines + 90% less spawn overhead) and lead the tech team for IAR Cell at IIT Palakkad (2,000+ alumni). Here's the timeline. [NAVIGATE:experience]";
    } else if (lowerMsg.includes('education') || lowerMsg.includes('college') || lowerMsg.includes('cgpa')) {
      reply += "I'm a 3rd year B.Tech Data Science & Engineering student at IIT Palakkad (CGPA 8.2 — compiles with a few warnings). [NAVIGATE:education]";
    } else {
      reply += "I speak C++, Python, TypeScript, and a worrying amount of coffee. Ask me about:\n- My flagship builds (TechSearch, Grain Quality Analyzer, CrimeScope, NUMERIX)\n- Full-stack & AI projects (TermsGuard, Nescafe IITPKD, Planora, Fin Voice)\n- My Vehant Technologies internship or IAR Cell work\n- My stack or why you should hire me.";
    }

    // Stream the simulated reply in small chunks to mimic typing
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
