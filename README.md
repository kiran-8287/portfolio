# Sai Kiran Vullengala — Portfolio

This is my corner of the web for the things I build: search tools, computer-vision experiments, practical software, and ideas that started as "what if?" Take a look around; the projects have demos to try and a desk robot that can talk back.

[Open the live portfolio](https://kirann-portfolio.vercel.app/)

[![Preview of the portfolio](public/portfolio-preview.jpg)](https://kirann-portfolio.vercel.app/)

I'm a B.Tech Data Science & Engineering student at **IIT Palakkad**. At **Vehant Technologies**, I worked on X-ray data pipelines and synthetic scan generation. I like taking a technical idea past the prototype stage and making it something people can actually use.

## Highlights

- These are working projects, not just screenshots: explore demos, implementation notes, and the source behind them.
- Meet **Kiran AI**: ask it a question, dictate a message on supported browsers, or let it point you around the site.
- The portfolio has a hand-drawn, animated feel, with a little 3D and plenty to explore beyond the project list.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Styling and motion:** Tailwind CSS, Framer Motion, GSAP, Lenis
- **3D:** Three.js
- **API:** Express for local development and Vercel functions in `api/` when deployed
- **Integrations:** Groq, Gemini, Cartesia, and EmailJS

## Projects

The first four projects get the front-row seats. Open **Explore Project** for the build notes, screenshots, and links; choose **View All Projects** for the full collection, including my Vehant internship work and Planora.

| Project | What to try |
| --- | --- |
| [TechSearch](https://github.com/kiran-8287/search-engine) | Search MDN and Stack Overflow, peek at source previews, then compare lexical, semantic, and hybrid retrieval in IR Lab. |
| [Grain Quality Analyzer](https://github.com/kiran-8287/grain-quality-analyzer) | Give it a rice sample photo and inspect the masks, estimated grain counts, and pixel measurements. [Live demo](https://grain-quality-analyzer.vercel.app/) |
| [CrimeScope](https://github.com/kiran-8287/crimescope) | Follow district-wise recorded crime across India with maps, comparisons, rankings, and a data lab. Covers IPC (2021–2023), BNS (2024), and SLL (2021–2024), backed by a reproducible Python analysis pipeline. |
| [NUMERIX](https://github.com/kiran-8287/numerix) | Take a team-built C11 numerical library from its CLI to standalone demos and a browser showcase. |
| [TermsGuard](https://github.com/kiran-8287/tos-risk-flagging) | Drop in or paste a policy, inspect the flagged clauses, and jump straight to the wording behind them. |
| Synthetic X-Ray Scan Generation | Built during my Vehant Technologies internship: X-ray data ingestion, scan preparation, and an internal tool for generating synthetic scans. |
| [Planora](https://github.com/kiran-8287/planora) | Sketch measured floor plans, furnish multiple levels, and export them as scaled vector PDFs. [Live demo](https://kiran-8287.github.io/planora/) |

| TechSearch | NUMERIX |
| --- | --- |
| ![TechSearch search results for CSS grid](src/assets/projects%20ss/techsearch/techsearch-results.webp) | ![NUMERIX showcase landing page](src/assets/projects%20ss/numerix/numerix-showcase-overview.webp) |

## Kiran AI

Find the floating robot and say hello. Kiran AI can chat, take dictated messages on supported browsers, and help you find your way around. Try `/projects`, `/skills`, or `/resume` to jump to a section. With the API keys configured, Groq streams replies with Gemini as a fallback; Groq and Cartesia power text-to-speech. The browser handles microphone access and audio playback.

## Run locally

You'll need Node.js 22.12 or newer and npm. From the repository root, install the frontend dependencies and start Vite:

```bash
npm ci
npm ci --prefix server
npm run dev
```

Open [the local portfolio](http://localhost:5173). Vite brings up the frontend and Express API together. Want to run the API by itself? Use `npm start --prefix server` to start it on port 5000. The local server and Vercel deployment share the `/api/health`, `/api/chat`, and `/api/tts` handlers.

### Optional integrations

To give Kiran AI its voice and replies, add the relevant keys to `server/.env`. On Vercel, set them as server-side project environment variables. Keep API keys out of frontend variables.

```dotenv
GROQ_API_KEY=your_groq_key
GEMINI_API_KEY=your_gemini_key
CARTESIA_API_KEY=your_cartesia_key
```

For the contact form to deliver messages, set these EmailJS values in the root `.env` file or the Vercel build environment.

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Build and check

```bash
npm run build
npm run preview
npm run lint
```

The build writes to `dist/`; `npm run preview` serves that production build locally. Express handles local API requests, while deployment uses the Vercel handlers in `api/`.

## Project structure

| Location | What it controls |
| --- | --- |
| [Portfolio data](src/data/portfolio.ts) | Profile, experience, education, skills, and the project collection. |
| [Newer project entries](src/data/projects.ts) | Project descriptions, technical highlights, screenshots, and links. The first four entries appear in the featured grid. |
| [Screenshots](src/assets/projects%20ss/) | Project covers and gallery images. |
| [Components](src/components/) | Portfolio interface, project modal, and chat assistant. |
| [Express server](server/server.js) and [Vercel handlers](api/) | Local and deployed API endpoints. |

## Contact

[Email](mailto:saikiranvullengala@gmail.com) · [LinkedIn](https://www.linkedin.com/in/saikiran-vullengala) · [GitHub](https://github.com/kiran-8287)
