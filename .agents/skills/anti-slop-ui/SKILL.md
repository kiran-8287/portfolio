---
name: anti-slop-ui
description: >-
  Eliminates generic AI-generated website aesthetics ("AI slop") and enforces
  bespoke editorial craft, OKLCH color restraint, and physics-driven Lenis + GSAP
  motion choreography. Activate before planning, designing, or modifying any UI,
  landing page, portfolio, or React/CSS component.
---

# Anti-Slop UI & Editorial Motion Skill

Synthesized from leading open-source anti-slop design standards (`anthropics/skills` `frontend-design`, `pbakaus/impeccable`, `Leonxlnx/taste-skill`, `nutlope/hallmark` / `sloplint`, `wwewtech/anti-slop-design`, `felipebasurto/unslop-ui`) paired with `darkroomengineering/lenis` and `greensock/GSAP` v3.15+ choreography.

## 1. Non-Negotiable Visual & Structural Bans

Never emit these tell-tale "AI-generated template" patterns:

- **Color & Surface Clichés**
  - Purple/indigo-to-cyan/pink gradients, ambient floating mesh blobs, neon outer glows, or gradient-clipped display headings (`background-clip: text`).
  - Pure `#000000` or pure `#ffffff`. Always tint neutrals in `oklch()` with slight hue/chroma (`0.005–0.015`).
  - Unmotivated `backdrop-blur` glassmorphism on every card and cursor-spotlight border glow tricks.
- **Typography & Microcopy Clichés**
  - Defaulting to `Inter`, `Space Grotesk`, `Space Mono`, `Outfit`, or `Plus Jakarta Sans` when crafting a distinctive personal/editorial site.
  - Uppercase tracked eyebrow kickers above every section (`01 // SELECTED WORK`), redundant subtitles restating the heading, hype buzzwords (*seamless, elevate, delve, tapestry, supercharge, bespoke*), em-dash overuse, and emojis used as UI icons.
- **Layout & Portfolio Starter-Pack Clichés**
  - Symmetrical centered hero + pulsing green availability dot (`🟢 Available`) + 2 pill buttons + glowing orb.
  - **Bento grids** of uniform rounded-2xl cards that flatten flagship work to the same weight as filler bios.
  - **Nested cards** (cards inside cards, pill-tag soup inside rounded cards) — flatten hierarchy with `1px` architectural hairlines and tabular monospace metadata.
  - **Fake IDE / JSON bio cards** (`{ "coffee": "Infinity" }`) with macOS traffic-light dots.
  - **Gratuitous `⌘K` command palettes** on small sites where 4–5 header links already communicate the whole site.
  - **Infinite ambient loops** (spinning skill clouds, bouncing scroll-down arrows, pulsing status dots).

## 2. Replacement Craft Principles

1. **OKLCH 60-30-10 Palette:** Define semantic CSS variables using `oklch(L C H)` — 60% calibrated canvas paper/obsidian, 30% elevated surface & hairline borders (`1px`), 10% **one** unmistakable signature accent.
2. **Intentional Type Contrast:** Pair a distinctive editorial/display face (e.g., `Archivo`, `Instrument Serif`, `Syne`, `Switzer`) with a disciplined technical sans (`IBM Plex Sans`) and monospace (`IBM Plex Mono`) reserved strictly for `tabular-nums`, timestamps, metrics, and coordinates.
3. **Asymmetric Editorial & Index Layouts:** Give flagship projects wide visual space (pinned showcase or architectural spread) and group secondary items into a scannable `1px` hairline index with crisp `2px–6px` radii.
4. **Judgment Over Theater:** Replace decorative widgets with real artifacts: actual screenshots, concrete measured numbers, architectural trade-offs, and a grounded Colophon.
5. **Tactile Micro-Interactions:** Reserve motion for user interaction (`120–240ms` ease-out, `active:scale-[0.97]`) and purposeful scroll choreography. Always implement `:focus-visible`, never use `transition: all`, and honor `prefers-reduced-motion`.

## 3. Lenis + GSAP Motion Discipline

When adding smooth scroll and scroll choreography, follow [lenis-gsap-patterns.md](./references/lenis-gsap-patterns.md):

- Use **one unified `rAF` loop** (`autoRaf: false` on `<ReactLenis>`, driven by `gsap.ticker` with `gsap.ticker.lagSmoothing(0)` and `useLenis(ScrollTrigger.update)`).
- Wrap all GSAP code in `useGSAP(..., { scope })` and gate scroll/pin/parallax animations inside `gsap.matchMedia()` for desktop vs. mobile and `(prefers-reduced-motion: no-preference)`.
- Pick **one focal scroll signature** (e.g., `SplitText` masked headline + one pinned horizontal flagship track + `Flip` index filtering + `DrawSVGPlugin` timeline spine) rather than animating every element with generic fade-up reveals.

## 4. Pre-Ship Verification Gate

Before finalizing any UI change:
1. Check every section for nested cards, pulsing dots, gradient text, eyebrow spam, or `Inter`/purple defaults.
2. Verify Light & Dark mode contrast, `:focus-visible` outlines, and mobile stacking (`100dvh` / `100svh`, never `h-screen`).
3. Confirm `data-lenis-prevent` is attached to modals/drawers with internal scrollbars and `prefers-reduced-motion` disables pinning/scrubbing cleanly.
4. Run `npm run build` and `npm run lint` cleanly.
