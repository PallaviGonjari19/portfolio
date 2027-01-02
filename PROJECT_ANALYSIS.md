# PROJECT_ANALYSIS.md

## Project Overview
Warm-tactile interactive developer portfolio for **Pallavi Gonjari** (Full Stack Developer & Computer Engineer, Pune, India), built with **React 19 + Vite 6** and deployed on **Vercel** at **https://pallavigonjari.vercel.app/**. Dual themes toggle via a persistent hanging walnut pull cord: **Warm Espresso Dark** (`#1e1b19` / `#ece8e1`) and **Warm Gallery Linen Light** (`#ebe7e1` / `#181615`).

## Tech Stack
- **Framework & Build:** React 19, Vite 6 (`base: './'`, ES modules, `manualChunks: { motion: ['framer-motion', 'lenis'] }`)
- **Motion & UI:** Framer Motion, Lenis smooth inertia scroll, Lucide React
- **Typography:** Bricolage Grotesque, Instrument Serif (italic accents), IBM Plex Mono
- **Styling:** `src/styles/tokens.css` & `src/styles/global.css` (native `color-scheme` sync, responsive `360px–1920px`)
- **Hosting & Routing:** Vercel (`vercel.json` SPA rewrites, scoped caching, security headers) + `public/_redirects`

## Architecture Layer Map
- `index.html` — Title (`Pallavi Gonjari | Full Stack Developer`), canonical/OG/Twitter URLs (`https://pallavigonjari.vercel.app/`), `og-preview.jpg` (`1200×630`), favicon, Apple touch icon, Google Fonts
- `public/` — `pallavi_cutout_bw.webp`, `pallavi_cutout_color.webp`, `projects/dragonway-*.webp` (4 guest storefront captures), `og-preview.jpg`, `apple-touch-icon.png`, `favicon.svg`, `Pallavi_Gonjari_Resume.pdf`, `_redirects`
- `src/data/portfolioData.js` — Single source of truth for profile, Dragon Way + 3 open-source projects, 6 skill categories (30 skills), experience/training, education, certifications, and verified links
- `src/components/Navbar.jsx` & `ThemePullCord.jsx` — Floating soft-glass pill nav + live Pune time + braided walnut pull cord toggling Dark ↔ Light
- `src/components/Hero.jsx`, `FlipNotepad.jsx`, `PortraitBrushReveal.jsx`, `ThreadsBackground.jsx`, `CustomCursor.jsx` — Asymmetric hero, 3D spiral flip notepad, transparent WebP hover-brush portrait reveal, subtle cursor-reactive threads, calligraphic ribbon cursor
- `src/components/ProfileCardModal.jsx` — 3D tiltable/flippable Developer Card (`Exp. & Training` stat)
- `src/components/Projects.jsx`, `MonitorMockup.jsx`, `CaseStudyModal.jsx` — **Dragon Way** featured centerpiece card (ID-based lookup, desktop/mobile WebP mockups, `Live Production` badge, no GitHub link) + 4 arched fluted doors opening dedicated project rooms
- `src/components/Experience.jsx` — Sticky monumental-year timeline (TechTech Internship, QSpiders Professional Training, B.E. Computer Engineering, HSC)
- `src/components/Skills.jsx` — **The Gallery Bookshelf**: 6 clothbound hardcover volumes (`I`–`VI`) opening into a 2-page reading spread
- `src/components/Certifications.jsx` — Verified credential cards with lightbox inspection
- `src/components/Contact.jsx` — Grounded footer with updated pan-India availability statement, `mailto:`, clipboard copy, social links, dynamic copyright year, floating scroll-progress `↑` button (visible Command Palette button removed)
- `src/components/DevConsole.jsx` — Hidden `Ctrl+K` / `Cmd+K` accessible command palette (ID-aware project lookup, `label`/`id`/`name` on input)

## Invariants & Security Rules
- **Zero mock data:** All metrics, roles, technologies, certifications, and links are verified against Pallavi's CV and live sites; no fabricated claims or sole-ownership claims on Dragon Way.
- **Privacy & repo hygiene:** No API keys, secrets, `.env` files, or customer PII; `backup_static/`, `node_modules/`, `dist/`, and local scratch images are gitignored.
- **Caching hygiene:** `immutable` applies only to hashed `/assets/*`; `/index.html` and `/Pallavi_Gonjari_Resume.pdf` revalidate; unhashed images use 24h cache + SWR.
- **Accessibility & responsiveness:** `prefers-reduced-motion` honored, `Escape` closes modals safely, zero horizontal overflow across `1440×900`, `768×1024`, and `390×844`.

## Recent Changes
- **2027-01-02 (`92ae28f`)**: Removed visible Command Palette button from footer (kept `Ctrl+K` shortcut hidden).
- **2027-01-02 (`324d970`)**: Configured permanent `https://pallavigonjari.vercel.app/` canonical/OG/Twitter URLs, updated QSpiders to `Python Full Stack Development Trainee` (`Professional Training`), and updated pan-India availability text.
- **2027-01-01 (`bf586b6`)**: Added Dragon Way (`01`) industry showcase + ID-based lookups, updated 6-volume/30-skill bookshelf & resume PDF, converted hero cutouts to transparent WebP (`dist/` `10.17 MB` → `1.71 MB`), generated `og-preview.jpg` & icons, added `vercel.json`/`_redirects`, fixed mobile pull-cord overlap, console input labeling, and dynamic copyright year.
- **2026-12-23 (`b279ea8`)**: Initial warm-tactile gallery portfolio push (`Warm Espresso ↔ Warm Linen`, pull cord, flip notepad, arched project doors, bookshelf, resume).
