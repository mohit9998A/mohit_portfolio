# Mohit Dutta — Portfolio

Single-page portfolio for **Mohit Dutta, AI/ML Engineer** (Generative AI, Agentic AI, enterprise LLM systems, AI automation).

Design concept: **"Editorial Intelligence"** — each project is presented like an engineering drawing sheet: a title block, numbered figures, and an interactive schematic. All diagrams share one line language (1px lines, square port terminals, orthogonal routing, cobalt only on the active path). There is one orchestrated motion moment — the hero schematic draws itself and dispatches a pulse to each node once — and everything else animates only in response to the visitor.

## Stack

| Concern    | Choice                                                                  |
| ---------- | ----------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack), React 19, TypeScript                |
| Styling    | Tailwind CSS 4 — tokens in `src/app/globals.css` (`@theme`)             |
| Motion     | Motion (Framer Motion) via `LazyMotion`, loaded on idle/first interaction |
| Icons      | lucide-react                                                            |
| Fonts      | Sora (display), Inter (body), IBM Plex Mono (labels) via `next/font`    |

GSAP and Three.js were deliberately left out: the hero must be SVG per the brief, Motion's `useScroll` covers the scroll-linked effects, and both libraries would cost the mobile Lighthouse score.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checks)
npm run start      # serve the production build
npm run lint       # ESLint (next/core-web-vitals + TypeScript)
```

Requires Node.js 20.9+.

## Configuration

Copy `.env.example` to `.env.local` and adjust:

| Variable                 | Purpose                                                                                       |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`   | Canonical URL for metadata, Open Graph, sitemap and JSON-LD. On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL` automatically — set it when you use a custom domain. |
| `NEXT_PUBLIC_RESUME_URL` | Resume link. Defaults to `/resume/Mohit-Dutta-AI-ML-Engineer-Resume.pdf` (shipped in `public/`). |

## Editing content

All copy and links live in typed data files — no component changes needed for routine updates:

- `src/content/site.ts` — name, contact details, profile links, navigation, SEO strings
- `src/content/projects.ts` — the five case studies and "Beyond Enterprise AI"
- `src/content/profile.ts` — capabilities, experience, tech stack (with case-study cross-references), patent, hackathons, education, hero metrics

Assets: `public/resume/` (resume PDF), `src/assets/mohit-dutta-portrait.jpg` (About portrait, optimised by `next/image`), `assets/fonts/` (font files used only to render the Open Graph image).

## Structure

```
src/
  app/                 layout, page, globals.css (design tokens), SEO routes
                       (opengraph-image, sitemap, robots, manifest, icon.svg)
  components/
    hero/              hero + interactive orchestrator schematic
    work/              case-study shell + one figure per project
                       (architecture swimlane, dashboard mock-up, flows, ledger)
    sections/          capabilities, experience, stack, research, about, contact
    layout/            header (scroll-spy), full-screen mobile menu, footer
    providers/         lazy Motion provider, anchor-scroll controller
    ui/                links/buttons, section heading, copy button, reveal observer
  content/             all copy, links and data
  lib/                 small hooks and helpers
```

## Performance and accessibility

Measured on the production build with Lighthouse 13 (local, simulated throttling):

| Run     | Performance | Accessibility | Best practices | SEO | LCP  | CLS |
| ------- | ----------- | ------------- | -------------- | --- | ---- | --- |
| Mobile  | 91–93       | 100           | 100            | 100 | 1.2s | 0   |
| Desktop | 100         | 100           | 100            | 100 | 0.3s | 0   |

What keeps it fast:

- **Deferred rendering** — below-the-fold sections use `content-visibility: auto` (`defer-render` utility), cutting initial layout work roughly in half on mobile.
- **Accurate anchor jumps** — native smooth scrolling misses its target when deferred sections render mid-scroll, so `components/providers/anchor-scroll.tsx` re-measures the target every frame and settles once it stops moving. It respects reduced motion, moves focus on keyboard activation and keeps back/forward history.
- **CSS-only hero reveal** — the headline animates before JavaScript loads; the lede never fades in because it is the LCP element on phones.
- **Lazy Motion** — `domAnimation` loads on browser idle or the first interaction.
- **Fonts** — rupee amounts render in Plex Mono so the 84KB Inter `latin-ext` subset is never downloaded.

Accessibility: semantic landmarks, skip link, visible focus states, ARIA tabs with arrow-key support in the dashboard, focus-trapped mobile menu (Esc closes, focus returns), screen-reader text for every interactive diagram, data tables behind charts, WCAG AA contrast (muted text uses `#686E75` instead of Stone Grey where text is small), and `prefers-reduced-motion` honoured everywhere.

## Deploying to Vercel

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Optionally set `NEXT_PUBLIC_SITE_URL` (custom domain) and `NEXT_PUBLIC_RESUME_URL`.
3. Deploy. Everything is statically prerendered, including the Open Graph image.

## Component research

Components were researched through the 21st.dev MCP catalogue, the Magic UI and Aceternity registries and the shadcn CLI, then adapted rather than copied so the site keeps one visual language:

- Hero schematic — technique from Magic UI *Animated Beam* / 21st.dev *Nodes*, rebuilt as fixed-geometry SVG with container-query layouts and a one-time pulse instead of an endless loop.
- Experience rail — Aceternity *Timeline*, rewritten to animate `scaleY` (GPU) instead of height.
- Mobile menu — pattern from 21st.dev *Immersive Full Screen Navigation* (clip-path reveal, focus trap, scrollable overflow).
- Magic UI *Number Ticker* was evaluated and left out: counting up to 3 or 4 adds motion without information.

Illustrative data in the product mock-ups (prices, ranks, ledger rows) is labelled as such on the page.
