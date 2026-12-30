# PROJECT_ANALYSIS.md

## Project Overview
Warm-tactile editorial portfolio for **Pallavi Gonjari** (Full Stack Developer & Computer Engineer, Pune, India), built with **React 19 + Vite 6** and inspired by warm minimalist gallery craft. Features a dual theme toggled via a persistent hanging walnut pull cord: **Warm Espresso Dark** (`#1e1b19` / `#ece8e1`) and **Warm Gallery Linen Light** (`#ebe7e1` / `#181615`). Typography: **Onest** (primary sans) + **IBM Plex Mono** (micro-labels & dates).

## Tech Stack
- **Framework**: React 19 + Vite 6 (`base: './'`)
- **Motion & Scroll**: Framer Motion (pull cord physics, flip notepad, arched door reveals, 3D tiltable/flip-able Developer Card, modals) + Lenis smooth inertia scroll
- **Icons**: Lucide React
- **Styling**: Custom modular CSS (`src/styles/tokens.css`, `src/styles/global.css`) with native `color-scheme` sync and full responsive support (`360px–1920px`)

## Architecture Layer Map
- `index.html` — SEO/OG metadata, `PG` SVG favicon, Google Fonts (`Onest`, `IBM Plex Mono`)
- `public/` — `pallavi_cutout_bw.png` (transparent monochrome cutout from `profile_full.png`), `profile_full.png` (full-color card portrait), `profile_square.jpg`, `Pallavi_Gonjari_Resume.pdf`, `favicon.svg`
- `backup_static/` — Untouched backup of original static HTML/CSS/JS site (gitignored)
- `src/data/portfolioData.js` — Single source of truth for verified CV facts, roles, projects, skills, experience, education, certifications, and links
- `src/components/Navbar.jsx` — Clean single-line nav + live **Pune local time** pill (no `⌘K` button in header)
- `src/components/ThemePullCord.jsx` — Hanging braided rope + walnut knob toggling Warm Espresso ↔ Warm Linen
- `src/components/Hero.jsx` & `FlipNotepad.jsx` — Two-tone heading, tilted spiral-bound 1-line flip notepad (`01 / 04`), flush monochrome cutout portrait, `"My developer card"` chip, pill CTAs, 3-column bottom status strip
- `src/components/ProfileCardModal.jsx` — 3D tiltable & flip-able collectible Developer Card revealing Pallavi's full-color portrait and verified dossier (zero mock scores)
- `src/components/Projects.jsx` & `CaseStudyModal.jsx` — Rounded-top sheet with 4 arched fluted doors (`GRIEVIO`, `NLP CLASSIFIER`, `LOGISTICS ANALYTICS`, `RESUME & DOSSIER`), brushed brass plaques, borderless ghost-overlay checklists (`pointer-events: none`), and full Case Study modal
- `src/components/Experience.jsx` — Sticky monumental-year vertical timeline (`2026` → `2025` → `2021`) with glowing sage active dot and dimmed inactive milestones
- `src/components/Skills.jsx` & `Certifications.jsx` — Balanced 3-col skill switcher (`3+2`, zero percentage bars) + verified credential cards with lightbox
- `src/components/Contact.jsx` — Grounded dark-espresso footer sheet with `Say hello →`, copy email, GitHub/LinkedIn/LeetCode/Resume, live Pune time, discreet `Ctrl+K` palette trigger, and smart-hiding floating `↑` progress ring
- `src/components/DevConsole.jsx` — Hidden `Ctrl+K` / `Cmd+K` interactive developer console

## Invariants & Security Rules
- **Zero mock data**: All metrics (`8.75/10`, `94.13%/96%/99.58%`, `50,000+ records`, `1 Fact + 7 Dims`), links (`linkedin.com/in/pallavigonjari`, `leetcode.com/u/pallavi_1903/`), roles, and certifications are verified against Pallavi's CV and repos.
- **No React hook-order violations**: All Framer Motion hooks run unconditionally above conditional JSX.
- **Accessibility & responsiveness**: `prefers-reduced-motion` honored, `color-scheme` matched to theme, zero horizontal overflow at `1440×900` and `390×844`.

## Recent Changes
- **2026-12-23**: Redesigned portfolio in warm-tactile gallery aesthetic (**Warm Espresso ↔ Warm Linen**): hanging walnut pull cord, monochrome cutout portrait (`pallavi_cutout_bw.png`), spiral flip notepad, 3D full-color Developer Card modal, 4 arched fluted brass-plaque project doors, sticky monumental year timeline, balanced Skills/Certifications, and grounded dark-espresso footer. Fixed React #310 hook error in `ProfileCardModal`, doors `pointer-events`, 1-line flip notepad, dark/light scrollbar `color-scheme`, cutout hair fringe, and mobile chip framing — verified in Chrome (`0` console errors).
