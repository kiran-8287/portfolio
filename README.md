# Sai Kiran Vullengala — Portfolio

An interactive portfolio for exploring my software projects, engineering experience, and experiments.

[Open the live portfolio](https://kirann-portfolio.vercel.app/)

[![Preview of the portfolio](public/portfolio-preview.jpg)](https://kirann-portfolio.vercel.app/)

I'm a B.Tech Data Science & Engineering student at **IIT Palakkad** and previously interned as an **SDE at Vehant Technologies**.

## Highlights

- Explore project write-ups, interactive demos, screenshots, and source repositories.
- Chat with **Kiran AI**, dictate messages on supported browsers, or use it to navigate the site.
- Browse an illustrated, animated portfolio built around projects, experience, skills, and education.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Styling and motion:** Tailwind CSS, Framer Motion, GSAP, Lenis
- **3D:** Three.js
- **API:** Express for local development and Vercel functions in `api/` when deployed
- **Integrations:** Groq, Gemini, Cartesia, and EmailJS

## Projects

The portfolio opens with four featured projects. Select **Explore Project** for implementation notes and any available screenshots or links. Select **View All Projects** for the full collection, including my Vehant internship project and Planora.

| Project | What to try |
| --- | --- |
| [TechSearch](https://github.com/kiran-8287/search-engine) | Search MDN and Stack Overflow, inspect source previews, and compare lexical, semantic, and hybrid retrieval in IR Lab. |
| [Grain Quality Analyzer](https://github.com/kiran-8287/grain-quality-analyzer) | Upload a rice sample photo and inspect individual masks, estimated counts, and pixel measurements. [Live demo](https://grain-quality-analyzer.vercel.app/) |
| [CrimeScope](https://github.com/kiran-8287/crimescope) | Explore NCRB district-wise recorded crime across India with maps, district profiles, comparisons, rankings, and a data lab. Covers IPC (2021–2023), BNS (2024), and SLL (2021–2024), with a reproducible Python analysis pipeline. |
| [NUMERIX](https://github.com/kiran-8287/numerix) | Explore a team-built C11 numerical library through its CLI, standalone C demos, and browser showcase. |
| [TermsGuard](https://github.com/kiran-8287/tos-risk-flagging) | Upload or paste a policy, review clause predictions, and jump to the source wording. |
| Synthetic X-Ray Scan Generation | My Vehant Technologies internship project covered X-ray data ingestion, scan preparation, and an internal application for generating synthetic scans. |
| [Planora](https://github.com/kiran-8287/planora) | Draw measured floor plans, furnish multiple floors, and export scaled vector PDFs. [Live demo](https://kiran-8287.github.io/planora/) |

| TechSearch | NUMERIX |
| --- | --- |
| ![TechSearch search results for CSS grid](src/assets/projects%20ss/techsearch/techsearch-results.webp) | ![NUMERIX showcase landing page](src/assets/projects%20ss/numerix/numerix-showcase-overview.webp) |

## Kiran AI

Open the floating robot to chat, dictate a message on supported browsers, or ask it to navigate the site. Commands such as `/projects`, `/skills`, and `/resume` work directly in the chat. Groq streams replies with Gemini as a fallback. Groq and Cartesia provide text-to-speech. The browser handles microphone access and audio playback.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root, install the frontend dependencies and start Vite.

```bash
npm ci
npm ci --prefix server
npm run dev
```

Open [the local portfolio](http://localhost:5173). Vite loads the Express API in the same process. For a standalone API on port 5000, run `npm start --prefix server`. Both use the same handlers as Vercel for `/api/health`, `/api/chat`, and `/api/tts`.

### Optional integrations

For generated chat replies and voice playback, add the relevant keys to `server/.env`. For a Vercel deployment, set the same keys as server-side project environment variables. Keep API keys out of frontend variables.

```dotenv
GROQ_API_KEY=your_groq_key
GEMINI_API_KEY=your_gemini_key
CARTESIA_API_KEY=your_cartesia_key
```

For contact-form delivery, set these EmailJS values in the root `.env` file or the Vercel build environment.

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

The build writes to `dist/`, and preview serves that frontend build. Express handles local API requests. The deployed site uses the Vercel handlers in `api/`.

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
