# Recruiter-first home + case study hero — design spec

Date: 2026-09-17 · Branch: `feat/recruiter-first-home`

## Why

The live site (ziaulislam.me) audit on 2026-09-17 found the content strong and the wrapper hurting it:
zero images on the home page, a 22,000px scroll, a blank white viewport mid-page, hover-gated case
study heroes, a "use desktop" banner on phones, a rotating letter-split headline, hidden nav, home
timeline dates that contradict the resume, and no analytics. Recruiters give a portfolio 10–15 s.

## Concept — "Live components"

The recruiter handles the designer's actual components. Every micro-interaction on the home page is
a real UI component (toggle, slider, segmented control, chips, buttons, counters) doing something
delightful, which backs the claim "I design AI products and the design systems that ship them."
Interactions add to the information, never gate it. Everything a recruiter needs is visible with
zero hover, zero scroll-jacking, on a phone.

## Visual system (home)

- Light warm paper by default (`#F6F3EC`), ink `#141414`. Dark theme (`#0E0E0E` / `#F3F0E8`) via the
  inline hero toggle, persisted in `localStorage`, honoured `prefers-color-scheme` on first visit.
- Accent: deep sage `#2F6B4F` on light, `#8CC6A3` on dark (continuity with case study sage).
  Sticker yellow `#F6D35B` for playful chips only.
- Type: Space Grotesk (UI + headings), Instrument Serif italic (emphasis), JetBrains Mono (labels).
  Body ≥ 16px, labels ≥ 12px. No letter-split headlines; one fixed headline.
- Motion: springs via Framer Motion; every effect gated by `prefers-reduced-motion`.

## Home page — sections (≤ 6 viewports desktop)

1. **Nav** (sticky 64px) — logo + name · segmented control `Work · About · Contact` with a sliding
   active pill driven by scroll-spy · `Resume` ghost button · mini theme toggle. Mobile: logo, Resume,
   menu sheet.
2. **Hero** — status chip (live dot) "Open to Senior / Lead roles · Delhi NCR · live IST clock".
   Headline: *"I design AI products and the design systems that ship them."* Inline live parts:
   avatar chip (tilts on hover), a real toggle after "ship" that flips the theme, a `since 2019` pill
   that counts up to the current year when in view. Sub-line: role, company, 6labs.ai, 7 years,
   ~30 shipped. CTAs: **See the work** (primary, magnetic), Resume, Email (copies address).
   Proof strip: 4 count-up stat tiles (7 yrs · ~30 shipped · 12 studios paying · 7K+ devs), each
   linking to its source case.
3. **Work** — 6 tiles, 2-col grid, first spans full width. Tile = real screenshot in a thin
   browser frame, role + year chips on the frame, title, one-liner, metric sticker. Hover: image
   parallax follows cursor, sticker rotates in, arrow fills. Mobile: 1-col, static, all info shown.
   Order: 6labs.ai, nowStudio, Float, BlueStacks, Gamification, AI-native workflow.
   Amway India becomes a one-line "Earlier" row under the grid.
4. **How I work** — 3 cards with CSS-only live demos: metric bar fills (Metric before screen),
   token swatches recolour a mini button (System before screens), caret types a command
   (Prototype is the spec). Copy short; no combative lines.
5. **Timeline slider** — a real range input with 5 stops from the resume: 2019 Alpha Agency ·
   2020 Ikokas · 2020–21 Amway India · 2021 BlueStacks Product Designer · 2024 Senior → 2025 6labs
   lead. Card updates with role, company, highlights. Auto-advances until touched.
6. **About strip** — photo (tilts), three sentences, draggable skill chips with spring return,
   off-duty line, link to /about.
7. **Contact** — "Let's build something useful." Email button copies and morphs to "Copied".
   LinkedIn, CV (PDF), phone. Footer: designed in Figma, prototyped in code, no cookies.

## Case study pages (all 7)

- `HeroDeck` replaces `HeroSlabTrail`: a visible fanned stack of 3–5 curated screenshots, front one
  crisp. Hover tilts in 3D toward the cursor, click/tap cycles, dot indicator. Works on touch.
- `Tldr` card inserted right after the hero: Problem · My role & team · Shipped · Outcome, plus
  read time. Copy derived from each page's existing meta, role, and stats.
- Meta strip legibility: labels 12px, values 15px.

## Global

- Remove `MobileNotice`. Add Vercel Analytics (cookieless). Home dates match `resume.md`.
- Old home (`BrutalistHome`) kept in repo, no longer rendered.

## Out of scope

Rewriting case study bodies; the About page; Figma source (code-first prototype, Figma later).

## Addendum, 2026-09-17 (later): one visual world across every page

Decision: this version lives in its own project, `D:\AG_master\portfolio-v2`, so the original
(`D:\AG_master\portfolio`, untouched, on `main`) and this one can be tested side by side.

- Theme is site-wide. Tokens live on `<html data-theme>`, set pre-paint by a boot script in
  `app/layout.tsx`, read through `components/theme/store.ts` (`useSiteTheme`). Light paper is the
  default; dark follows the toggle or `prefers-color-scheme`.
- Case studies keep their content and structure but are re-themed: legacy `globals.css` variables
  (`--bg`, `--ink`, `--line`, `--accent`, `--font-grotesk`) are remapped onto the paper palette and
  Bricolage Grotesque; `.cs-page` overrides compact spacing, centre a 1240px measure, turn inverse
  sections into tinted bands, and restyle cards, figures, deck, TL;DR, next-case and footer.
  The wheel-scroll hijack is removed. Chrome is the shared nav with the case context in the centre,
  a progress line, `All work`, `Resume`, and the theme toggle.
- About is rebuilt (`components/about/AboutV2.tsx`) from the live site's "The Human" copy: on duty,
  off duty, five beliefs, career list, shared Contact. The old template lists (tools, hobbies,
  reading, listening) were dropped because they did not match the rest of the site.
- Resume keeps the A4 sheet, gains the shared nav, a Download PDF button, and prints clean.

## Addendum 2 (2026-09-17, later): story system for case studies

User feedback: pages felt boring and text-heavy; the case-study story was hard to follow and scan.
A judge panel (3 proposals: editorial / game HUD / cinematic; 2 judges) chose the editorial
"Feature Issue" system. Built as a shared layer (`components/case-study/StoryShell.tsx`,
`Compare.tsx`, `FlowScrubber.tsx`, `SecHead.tsx`, `components/site/ShaderAtmosphere.tsx`, the
"Story layer" blocks in `home.css`) plus per-page authoring by 7 parallel agents following
`docs/story-system.md`. Key rules from the judges: reading mode defaults to Full and is session-scoped
only; folded prose gets a labelled expander, never silent removal; the chapter deck is real DOM text
visible in both modes; the shader mounts on fine-pointer desktops with motion allowed only; count-ups
only on clean numbers; no game vocabulary; screenshots stay large.
