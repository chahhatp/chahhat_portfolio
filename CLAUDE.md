# CLAUDE.md: Chahhat Pandit's portfolio ("Pixel Garden")

Read this before every task. The full design spec is `docs/portfolio-build-spec.md`. It is the source of truth: when this file and the spec disagree, the spec wins. Ask before going against either.

## What we're building

A pixel-art portfolio for **Chahhat Pandit**, full-stack developer with a strong UI/UX side ("Full-stack developer · I design what I build"). Scrolling moves from a sunny day (flower meadow, butterflies) to an orange-blue evening to a night garden (thin plants, mushrooms, fireflies). It has six case-study pages:

- **Office projects (engineering):** `/work/integrations-platform`, `/work/scheduled-integrations`, `/work/integration-engine`
- **Personal projects (UI/UX + code):** `/projects/poster-studio`, `/projects/ecommerce-brand` (Keep It Shirty), `/projects/plant-app` (Rootine)

Reviewers will read this code on GitHub. Code quality is part of the portfolio.

## Stack (don't add or swap libraries without asking)

- React 19 + TypeScript (strict) + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`). Styling lives in Tailwind classes plus `src/index.css` (tokens, keyframes) only.
- shadcn/ui ("new-york", CSS variables) on Radix; `components.json` is committed
- react-router v7, lucide-react, sonner, `@fontsource/*` fonts
- Vitest + React Testing Library, ESLint + Prettier, GitHub Actions

## How we work

- **One step at a time.** Do only the step you were asked for. Don't start the next one, and don't "improve" other files on the way.
- **Plan first.** For any step bigger than a small fix, list the files you'll create or change and wait for "go".
- **Finish every step with:** `npm run lint && npm run test && npm run build` all passing, then a short summary: what changed, how to see it (URL / what to click), and anything unfinished. Then stop.
- **Commit per step** with a clear message (e.g. `feat(home): sky canvas mapped to scroll progress`). Never commit `node_modules`, `.env` or build output.
- If something in the spec is unclear or impossible, **ask**. Don't guess and don't silently simplify.
- Never delete or rewrite working features to fix an unrelated bug.

## Content rules

- All text comes from `src/content.ts`. Never hard-code copy in components.
- **Never invent facts:** no made-up metrics, research results, testimonials, dates or links. Unknown values stay as `[bracketed placeholders]`.
- The phone number appears only in the downloadable résumé (`public/resume.pdf`), never in page copy or components.
- MasterControl and Domo work is confidential: **no real screenshots**. Use the pixel covers, redrawn mockups with fake names ("Acme ERP") and diagrams, plus the line "Visuals are recreated to respect confidentiality."
- Keep It Shirty says "relaxed / loose fit", not "boyfriend". Its signature is the **heart stitched in the inseam**, not a pink second button.

## Code conventions

- Function components and hooks only. Named exports, except route pages.
- Feature folders: `src/site/*` (home), `src/projects/<project>/*`, `src/components/ui/*` (shadcn). Shared helpers go in `src/lib/`.
- **Logic is pure and tested:** sky colour, patterns + seeded RNG, the size finder, `isThirsty`, PIN validation, cursor phase. Keep these in `.ts` files with no React, plus `*.test.ts` beside them.
- Canvas work happens in components with `useRef` + `useEffect` + `requestAnimationFrame`:
  - always clean up
  - pause when `document.hidden`
  - respect `prefers-reduced-motion`
  - pre-render static layers to offscreen canvases
  - pixel art uses `imageSmoothingEnabled = false` / `image-rendering: pixelated`
- **shadcn first.** Every control is a shadcn component or a `cva` variant of one (`Button` variants `pixel` and `glass`, `Badge` variant `chip`). Don't hand-roll buttons, inputs, dialogs or sheets.
- **Theming through CSS variables only**, via wrapper classes `.theme-pixel`, `.theme-shirty`, `.theme-rootine`, `.theme-studio` (values in spec §1). Use no hex codes in components except inside canvas/SVG art and token files.
- No `any`, no `// @ts-ignore`, no `console.log` left behind. Small components (aim < 150 lines).

## Design rules (from the approved canvas)

- **Mobile-first**, tested at 360, 390, 768, 1024 and 1440 px (spec §2c):
  - menu in a `Sheet`
  - one column on phones
  - art pixel = 3 px on phones, 4 on desktop
  - no custom cursor on touch (tap scatters creatures)
  - sticky bars on case studies
  - Rootine full screen on phones
- **Accessibility is required:**
  - real `<button>` / `<a>` elements
  - visible focus rings
  - labels on every input
  - inline errors wired with `aria-describedby`
  - text contrast ≥ 4.5:1 (glass included)
  - tap targets ≥ 44 px
  - decorative canvases `aria-hidden`
  - a "Normal cursor" switch and recruiter mode
- Creatures and overlays use `pointer-events: none` and must never block a click.
- Fonts per page:
  - **Home:** Pixelify Sans + Space Mono
  - **Keep It Shirty:** Fraunces + DM Sans
  - **Rootine:** Instrument Serif + Manrope
  - **Poster Studio:** Bricolage Grotesque + IBM Plex

## Hosting: GitHub Pages

The site is deployed to **GitHub Pages** by a GitHub Actions workflow on every push to `main`.

- **Base path:** `vite.config.ts` sets `base` from the env var `VITE_BASE` (default `"/"`):
  - repo named `<username>.github.io` → `/`
  - any other repo name, e.g. `portfolio` → `/portfolio/`
- **Router:** `createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })`. Never hard-code `/` in links; use `<Link>` / `NavLink`.
- **Assets:** files in `public/` are referenced through `import.meta.env.BASE_URL` (e.g. `` `${import.meta.env.BASE_URL}covers/engine.png` ``), never as `"/covers/..."`.
- **Deep links on Pages:** the build copies `dist/index.html` to `dist/404.html`, so `/projects/plant-app` works on refresh and when shared. Add `dist/.nojekyll`.
- **Workflow:** `.github/workflows/deploy.yml` with `actions/checkout`, `actions/setup-node` (Node 22, npm cache), `npm ci`, `npm run lint`, `npm run test`, `npm run build`, `actions/upload-pages-artifact` (path `dist`), and `actions/deploy-pages`. Permissions `pages: write`, `id-token: write`. Concurrency group `pages`.
- No server code, no secrets, no env files: everything is static.

## Visual references

- The approved designs are the boards on the Claude Design canvas. Exported screenshots live in `docs/designs/` (one PNG per board). Match them when building a page, and say so if something can't match.
- Pixel covers and logo SVGs: `public/covers/*.png`, `public/brand/heart-mark-*.svg`.
- Sprite maps, palettes, sky colour stops and behaviour numbers are in the spec (§3–§9). Copy them exactly.

## Commands

- `npm run dev`: local site
- `npm run lint` / `npm run test` / `npm run build`: all three must pass before a step is done
- `npm run preview`: check the production build locally, with the same base path as GitHub Pages
