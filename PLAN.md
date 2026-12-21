# Redesign v2: plan

## Audit (before)
- Stack: one static `index.html` (~143 KB) with inline CSS/JS and the profile photo inlined as base64.
- No package.json, no build, no analytics, no favicon, no deploy config (Vercel served the file as-is).
- Content was stale (2nd year, 9.39 CGPA, internship "ongoing", MLSS "selectee"), had unverified Juvo
  metrics (-70%, <1s), emoji icons, no project links and no resume.

## Stack (after)
- Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind CSS v4. Deploys on Vercel with zero config.
- Fonts self-hosted with `next/font/local`: Unbounded (display), Geist (body), Geist Mono (HUD/labels).
- Motion: GSAP + ScrollTrigger (scrubbed timeline line, reveals), Lenis (smooth scroll).
- WebGL: OGL (about 30 KB) with raw shaders for the hero neural field, lazy-loaded, client-only.
- Icons: lucide-react plus two hand-drawn brand SVGs (GitHub, LinkedIn).
- No framer-motion: CSS transitions + GSAP cover every UI transition, so it would be dead weight.

## Content (`/content`)
- `site.ts` (identity, links, contact), `experience.ts`, `projects.ts`, `skills.ts`, `awards.ts`, `todo.ts`
  (Dell FutureMinds and ML Workshop placeholders, never rendered).
- Project links are optional fields; buttons render only when a URL exists.

## Components
- `components/hero/*`: NeuralField (OGL), DecodeText, TypedTerminal, StatusPill, BootSequence.
- `components/sections/*`: About (model card), Experience (timeline), Projects, Skills (graph + list), Credentials, Contact.
- `components/viz/*`: LnnChart, RiskRadarGraph, AvaranDemo, ArchDiagram.
- `components/ui/*`: SectionHeader, HudFrame, MagneticButton, Cursor, CommandPalette, Toast, Clock, ThemeToggle, Nav, Footer.
- `components/motion/*`: SmoothScroll (Lenis + ScrollTrigger sync), Reveal.

## Routes
- `/` home, `/projects/[slug]` case studies (static params for all projects), `/resume` (redirect to PDF),
  `not-found`, `opengraph-image`, `sitemap.xml`, `robots.txt`, `icon.svg`.

## Verification
- `npm run lint`, `npm run build`, Playwright screenshots at 360/768/1024/1440/2560, keyboard pass,
  reduced-motion pass, Lighthouse mobile run against `next start`.
