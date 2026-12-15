# Pixel Garden: Chahhat Pandit's portfolio

[![Deploy to GitHub Pages](https://github.com/chahhatp/chahhat_portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/chahhatp/chahhat_portfolio/actions/workflows/deploy.yml)

**Live site: <https://chahhatp.github.io/chahhat_portfolio/>**

![The home page: a pixel-art meadow under a day sky, with butterflies and the name floating above](docs/designs/01-home-desktop.png)

_Screenshot: the approved home board from `docs/designs/`._

## What it is

A pixel-art portfolio for a full-stack developer who designs what they build. As you scroll, the
page moves from a sunny meadow with butterflies to an orange-blue evening to a night garden with
mushrooms and fireflies. The cursor changes with the time of day: a dart frog by day, a bird in the
evening and a firefly at night.

There are six case studies:

| Group                     | Route                                                                                       | What's there                                          |
| ------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Office (engineering)      | [`/work/integrations-platform`](https://chahhatp.github.io/chahhat_portfolio/work/integrations-platform)   | Case study with redrawn diagrams and mockups          |
| Office (engineering)      | [`/work/scheduled-integrations`](https://chahhatp.github.io/chahhat_portfolio/work/scheduled-integrations) | Case study with redrawn diagrams and mockups          |
| Office (engineering)      | [`/work/integration-engine`](https://chahhatp.github.io/chahhat_portfolio/work/integration-engine)         | Case study with redrawn diagrams and mockups          |
| Personal (UI/UX + code)   | [`/projects/poster-studio`](https://chahhatp.github.io/chahhat_portfolio/projects/poster-studio)           | A working generative poster tool + case study         |
| Personal (UI/UX + code)   | [`/projects/ecommerce-brand`](https://chahhatp.github.io/chahhat_portfolio/projects/ecommerce-brand)       | Keep It Shirty: placeholder page, storefront to come  |
| Personal (UI/UX + code)   | [`/projects/plant-app`](https://chahhatp.github.io/chahhat_portfolio/projects/plant-app)                   | Rootine: a working plant-care prototype + case study  |

Office work is confidential, so its visuals are recreated with made-up names, not screenshots.

For a quick look, open the site with [`?mode=recruiter`](https://chahhatp.github.io/chahhat_portfolio/?mode=recruiter):
effects pause, the cursor is normal and a slim bar links straight to the work.

## Stack

- React 19 + TypeScript (strict) + Vite
- Tailwind CSS v4 and shadcn/ui (Radix), themed per page with CSS variables
- react-router v7, lucide-react, sonner, `@fontsource/*` fonts
- Vitest + React Testing Library, ESLint + Prettier
- GitHub Actions → GitHub Pages

## How I built this

- **Sky with noise and dither.** The day → evening → night gradient is drawn into a `<canvas>`
  pixel by pixel. Two octaves of value noise warp where each pixel looks up its colour, so the
  bands blend in organic patches instead of stripes. Each channel is then quantised with a 4×4
  Bayer matrix, which gives the ordered-dither look of old pixel art.
  ([`src/site/sky/sky.ts`](src/site/sky/sky.ts))
- **Creature steering.** Butterflies and fireflies each steer on their own: a wander heading that
  drifts with noise, a flee force from the cursor (or a tap on phones) that is strongest close up,
  and a dimming pass over text cards. Sprites are pre-rendered to an atlas once and stamped each
  frame. ([`src/site/creatures/steering.ts`](src/site/creatures/steering.ts),
  [`world.ts`](src/site/creatures/world.ts))
- **Seeded posters.** Poster Studio's patterns are pure functions of pattern, palette, density and
  seed, driven by a mulberry32 PRNG. The same settings always make the same poster, which is why
  every poster has a number. ([`src/lib/rng.ts`](src/lib/rng.ts),
  [`src/projects/poster-studio/patterns`](src/projects/poster-studio/patterns))
- **Size finder (planned).** Keep It Shirty's size finder, which suggests a size from your
  measurements, is designed in the spec but not built yet. That page is a placeholder for now.

Canvas components share the same rules: `useRef` + `useEffect` + `requestAnimationFrame`, clean up
on unmount, pause when the tab is hidden, respect `prefers-reduced-motion`, and pre-render static
layers offscreen. Logic such as sky colour, steering, patterns, `isThirsty` and the cursor phase
lives in plain `.ts` files with tests beside them.

## Folder map

```
src/
  site/                 Home page: the pixel garden
    sky/                Sky canvas, scroll progress, noise + dither
    meadow/  garden/    Day meadow and night garden layers
    creatures/          Butterflies, fireflies, petals, steering
    cursor/             Frog / bird / firefly cursors and the "Normal cursor" switch
    nav/  recruiter/    Top nav, mobile Sheet menu, recruiter mode
    caseStudy/          Shared case-study layout, prev/next, GitHub links
    art/                Sprite maps, palettes, pixel helpers
  projects/
    office/             The three office case studies and their diagrams
    poster-studio/      Poster Studio tool, patterns/*.ts (pure) + tests
    rootine/            Rootine prototype, isThirsty.ts + tests
  components/ui/        shadcn/ui components (with pixel / glass variants)
  lib/                  Shared helpers: seeded RNG, asset URLs, contrast, meta
  content.ts            Every piece of copy on the site
public/
  covers/  brand/       Pixel covers and logo marks
docs/
  portfolio-build-spec.md   The design spec
  designs/                  Exported design boards
```

## Run it locally

Requires Node 22.

```bash
npm ci
npm run dev        # http://localhost:5173
```

## Test and check

```bash
npm run lint
npm run test
npm run build
npm run preview    # production build served under /chahhat_portfolio/, like GitHub Pages
```

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): `npm ci`,
lint, test and build, then it uploads `dist` and deploys it to GitHub Pages.

- The build sets `VITE_BASE=/chahhat_portfolio/`. The router and every asset URL read the base from
  `import.meta.env.BASE_URL`, so nothing hard-codes `/`.
- The build copies `index.html` to `404.html` so deep links such as `/projects/plant-app` work on
  refresh, and adds `.nojekyll`.
- Everything is static: no server code, secrets or env files.
