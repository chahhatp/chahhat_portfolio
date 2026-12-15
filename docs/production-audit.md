# Production-readiness audit

Date: 2026-12-16 · Commit audited: `c56022b` (main) · Live site: <https://chahhatp.github.io/chahhat_portfolio/>

This is a read-only audit: no code was changed. Findings are ranked **High** (fix before sharing the
link with recruiters), **Medium** (fix soon) and **Low** (polish). Each one lists `file:line` and a
suggested fix.

## Summary

| Rank   | Count | Headline                                                                                   |
| ------ | ----- | ------------------------------------------------------------------------------------------ |
| High   | 3     | Home has no project cards or contact details; no route error boundary; Keep It Shirty is a stub |
| Medium | 9     | Dead global providers in the main bundle, SEO meta only exists after JS runs, CI never runs on PRs, … |
| Low    | 11    | Small duplication, unused files, untested glue code, font subsets, …                        |

What is already in good shape: `npm audit` is clean, there's no `any` / `@ts-ignore` /
`console.*` / `eslint-disable` anywhere in `src`, no component file is over 150 lines, both
external links use `rel="noreferrer"`, canvas loops pause when the tab is hidden or the canvas is
off screen and honour reduced motion, and every live route, cover and font loads (see
[Live check](#live-check)).

---

## Code quality

| Rank   | Finding                                                                                                                                                                   | Where                                                                       | Suggested fix                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| High   | The home page's About, Skills, Selected work, Experience and Contact sections are only headings. No project cards link to the six case studies, and there's no contact info. | `src/site/Home.tsx:35-39`, `src/site/PlaceholderSection.tsx:10`             | Build the real sections (spec §2): two-group project cards with covers, experience list, contact card. This is the next feature step, not a refactor. |
| High   | `/projects/ecommerce-brand` (Keep It Shirty) renders only its title: no storefront, size finder or case study.                                                             | `src/routes.tsx:21-29`, `src/site/CaseStudyPlaceholder.tsx:14-17`           | Build `src/projects/keep-it-shirty/` per spec §10b (ProductPage, SizeFinder, Bag, Checkout + tests) and lazy-load it like the other two. |
| Medium | `TooltipProvider` wraps the whole app, but no component uses a `Tooltip`. It pulls `@radix-ui/react-tooltip` and `react-popper` into the main chunk.                      | `src/main.tsx:11,23`                                                        | Remove the provider (and `components/ui/tooltip.tsx` if nothing needs it).                                             |
| Low    | Unused shadcn components: `card`, `separator`, `tabs` are imported nowhere outside `components/ui` and `src/dev`.                                                          | `src/components/ui/card.tsx`, `separator.tsx`, `tabs.tsx`                   | Delete, or keep only if a planned section needs them.                                                                   |
| Low    | `REDUCED_MOTION_QUERY` is defined twice.                                                                                                                                  | `src/site/art/useArtCanvas.ts:40`, `src/lib/useMediaQuery.ts:4`             | Import the one from `@/lib/useMediaQuery`.                                                                              |
| Low    | Unused cover image: `generative-posters.png` is not referenced (Poster Studio uses `poster-studio.png`).                                                                   | `public/covers/generative-posters.png`                                      | Delete it.                                                                                                              |
| Low    | `content.ts` is 883 lines and mixes site copy, project data and per-page copy.                                                                                             | `src/content.ts`                                                            | Optional: split into `content/site.ts`, `content/projects.ts`, `content/posterStudio.ts`, … and re-export from `content.ts`. |
| Low    | `siteUrl` is set but read by nothing (it was meant for absolute Open Graph URLs).                                                                                          | `src/content.ts:876`                                                        | Use it when adding OG tags (see SEO), or remove it.                                                                     |

## Performance

### Bundle size per route

From `VITE_BASE=/chahhat_portfolio/ vite build` (same as CI):

```
dist/assets/PosterStudioPage-BFuBJWCJ.css   15.88 kB │ gzip:   1.62 kB
dist/assets/PlantAppPage-C6nEoLvT.css       23.41 kB │ gzip:  11.63 kB
dist/assets/index-CERoQPBB.css              85.71 kB │ gzip:  20.83 kB
dist/assets/table-BfmfM5x5.js               20.19 kB │ gzip:   6.85 kB
dist/assets/PlantAppPage-BvY6Eq98.js        24.13 kB │ gzip:   7.05 kB
dist/assets/PosterStudioPage-CHrSSZD4.js    37.07 kB │ gzip:  12.34 kB
dist/assets/index-1ltNZy47.js              536.07 kB │ gzip: 172.68 kB
(!) Some chunks are larger than 500 kB after minification.
✓ built in 225ms
```

Plus 138 font files (`.woff` + `.woff2`, every subset of every family), 2.7 MB `dist` in total.

| Route                         | JS (gzip)                         | CSS (gzip)          |
| ----------------------------- | --------------------------------- | ------------------- |
| `/`, `/work/*`, 404           | 172.7 kB                          | 20.8 kB             |
| `/projects/poster-studio`     | 172.7 + 12.3 + 6.9 = **191.9 kB** | 20.8 + 1.6 kB       |
| `/projects/plant-app`         | 172.7 + 7.1 + 6.9 = **186.7 kB**  | 20.8 + 11.6 kB      |
| `/projects/ecommerce-brand`   | 172.7 kB                          | 20.8 kB             |

What's in the main chunk (source size, from a sourcemap build): react-dom 620 KB, react-router
369 KB, app code 231 KB, tailwind-merge 111 KB, sonner 68 KB, Radix tooltip/dialog/popper/focus
utilities ~120 KB.

| Rank   | Finding                                                                                                                                                       | Where                                                        | Suggested fix                                                                                                                               |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Medium | Main chunk is 536 kB (173 kB gzip) and trips Vite's 500 kB warning. The "about 160 KB of gzipped JS" claim in "How I built this" is now out of date.            | `src/content.ts:456`, `dist/assets/index-*.js`              | Remove the unused `TooltipProvider` and move `<Toaster />` into Poster Studio (below); then re-measure and update the copy with the real number. |
| Medium | `<Toaster />` (sonner, ~68 KB source) is mounted globally but only Poster Studio calls `toast`.                                                                | `src/main.tsx:10,25`, `src/projects/poster-studio/PosterStudio.tsx:2` | Mount `<Toaster />` inside `PosterStudioPage` so sonner ships in that lazy chunk.                                                          |
| Low    | The three office case studies and their diagram mocks are in the main chunk, so every home visit downloads them.                                                | `src/routes.tsx:3,39`                                        | Lazy-load `OfficeCaseStudy` the same way as the personal projects.                                                                         |
| Low    | `@fontsource/<family>/<weight>.css` imports every subset (cyrillic, latin-ext, vietnamese…) as both woff and woff2. Browsers only fetch what `unicode-range` needs, so transfer is fine, but `dist` carries 138 font files. | `src/main.tsx:1-4`, `PosterStudioPage.tsx:1-8`, `PlantAppPage.tsx:1-5` | Import `@fontsource/<family>/latin-<weight>.css` instead.                                                                                  |
| Low    | `useCursorPhase` recomputes on every scroll event without rAF batching.                                                                                         | `src/site/cursor/useCursorPhase.ts:27`                       | Wrap `update` in a `requestAnimationFrame` guard (as `useArtCanvas` already does).                                                         |

Canvas loops: `useArtCanvas` (`src/site/art/useArtCanvas.ts:97-165`) and `cursorDriver`
(`src/site/cursor/cursorDriver.ts:89-125`) pause on `document.hidden`, stop when off screen, draw a
still frame under reduced motion, debounce resize and clean up. Images: the covers are 1–7 KB PNGs.
Nothing to fix there.

## Accessibility

| Rank   | Finding                                                                                                                                       | Where                                         | Suggested fix                                                                                                      |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Medium | With the home sections empty, keyboard and screen-reader users who reach "Selected work" find only a heading and can't reach the case studies. Same root cause as the High code finding. | `src/site/Home.tsx:37`                        | Fixed by building the section; give each card one real `<a>` (`<Link>`) with the cover `alt` and the result line.   |
| Low    | The Keep It Shirty placeholder page has no unique `<title>` (it keeps "Chahhat Pandit") and no back link.                                       | `src/site/CaseStudyPlaceholder.tsx:13-17`     | Call `useDocumentMeta` and use `CaseStudyLayout` until the real page exists.                                       |

Checked and fine: all canvases sit under `aria-hidden` wrappers (`ArtCanvas.tsx:22`,
`CursorLayer.tsx:42`), the only `<img>` has `alt` (`CaseStudyHeader.tsx:25`), there's a skip link and
a `<main>` on every page, and `lang="en"` is set. The earlier Lighthouse pass (`73dd109`) covered
contrast and tap targets.

## SEO / meta

| Rank   | Finding                                                                                                                                                                                                    | Where                                           | Suggested fix                                                                                                                                                                         |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Medium | `index.html` has no `meta description` and no Open Graph or Twitter tags. Link previews on LinkedIn or Slack (which don't run JS) show only "Chahhat Pandit". Per-route meta only exists after React runs. | `index.html:4-7`, `src/lib/useDocumentMeta.ts:8` | Add a default description, `og:title`, `og:description`, `og:image` (absolute, from `siteUrl`) and `twitter:card` to `index.html`. For per-route previews, emit a small HTML file per route at build time (same plugin as `404.html`). |
| Medium | Deep links are served by GitHub Pages' `404.html` fallback, so every case-study URL answers with **HTTP 404**. Search engines won't index them, and some link checkers flag them as broken.                  | `vite.config.ts:13-26`                          | In the same build plugin, copy `index.html` to `dist/<route>/index.html` for each route in `content.projects`, so they return 200. Keep `404.html` for unknown paths.               |
| Low    | No `robots.txt`, `sitemap.xml` or `<link rel="canonical">`.                                                                                                                                                 | `public/`                                       | Add `public/robots.txt` and a generated sitemap listing the 7 routes under `siteUrl`.                                                                                                 |

## Error handling

| Rank   | Finding                                                                                                                                                                                                                                                                             | Where                                                                | Suggested fix                                                                                                                                                       |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High   | No route `errorElement` or error boundary. Any render error (e.g. `CaseStudyPlaceholder` throws on an unknown slug) or a failed lazy chunk shows react-router's raw "Unexpected Application Error" screen. A stale chunk is likely after a redeploy: a tab open from yesterday requests a `PosterStudioPage-<old hash>.js` that no longer exists. | `src/routes.tsx:48`, `src/site/CaseStudyPlaceholder.tsx:10`          | Add `errorElement` on the root route with a pixel-styled "Something broke" page (copy in `content.ts`). For chunk-load errors, offer a reload button, or auto-reload once. |
| Low    | `window.localStorage` is read outside the `try`. Some browsers throw a `SecurityError` from the getter itself when storage is blocked, before `readRecruiterMode` / `readNormalCursor` can catch it.                                                                                   | `src/site/recruiter/RecruiterMode.tsx:13`, `src/site/cursor/useNormalCursor.ts:4` | Wrap the getter: `() => { try { return window.localStorage; } catch { return undefined; } }`, shared from `src/lib/`.                                              |

Checked and fine: PNG export failures are caught and shown as a toast
(`PosterStudio.tsx:58-62`), and the export rejects cleanly when the SVG can't be rasterised
(`exportPng.ts:19`).

## Security

| Rank | Finding                                                                                                           | Where                                | Suggested fix                                                                 |
| ---- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------- |
| Low  | No Dependabot or Renovate config, so dependency and GitHub Action updates rely on memory.                          | `.github/`                           | Add `.github/dependabot.yml` for `npm` and `github-actions`, weekly.          |
| Low  | No Content-Security-Policy. GitHub Pages can't set headers, but a `<meta http-equiv>` CSP works for a fully static site. | `index.html`                         | Optional: add a CSP meta with `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'`, then test the PNG export (it uses a `data:` image). |

`npm audit`:

```
found 0 vulnerabilities
```

Checked and fine:

- No secrets, `.env` files or API keys in the repo. `.gitignore` covers `.env*`, `dist` and `node_modules`.
- No `dangerouslySetInnerHTML`, `innerHTML` or `eval`.
- Both `target="_blank"` links set `rel="noreferrer"` (`HowIBuiltThis.tsx:28`, `GithubLink.tsx:37`).
- The phone number isn't on the site.
- The workflow's permissions are scoped (`contents: read`, `pages: write`, `id-token: write`).

## Tests

All 41 test files and 361 tests pass. Pure logic (sky, steering, creatures, patterns, RNG,
`isThirsty`, cursor phase, history, poster file names) is covered.

| Rank   | Finding                                                                                                                                                                                     | Where                                                                                                   | Suggested fix                                                                                                  |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Medium | The size finder and PIN validation tests that spec §10b asks for don't exist, because Keep It Shirty isn't built.                                                                            | spec §10b; `src/projects/` (no `keep-it-shirty/`)                                                       | Write them with the storefront.                                                                                 |
| Medium | No coverage report, so gaps are invisible.                                                                                                                                                    | `package.json:6-14`, `vite.config.ts:34-38`                                                             | Add `@vitest/coverage-v8` (new dev dependency, needs your OK) and a `test:coverage` script; report in CI.      |
| Low    | Untested non-trivial modules: `lib/contrast.ts` (the 4.5:1 checks rely on it), `poster-studio/exportPng.ts`, `site/creatures/input.ts`, `site/cursor/cursorDriver.ts`, `site/nav/navTargets.ts`, `rootine/app/plants.ts`. | listed files                                                                                            | Start with `contrast.ts` (pure, used by a11y tests) and `navTargets.ts`; the canvas and DOM drivers can wait.   |
| Low    | No test that every route in `content.projects` renders and sets a unique title. That would have caught the Keep It Shirty title.                                                              | `src/routes.tsx`                                                                                        | Add one table-driven test over `content.projects` using `createMemoryRouter(routes)`.                          |

## CI / deploy

| Rank   | Finding                                                                                                                                                      | Where                                          | Suggested fix                                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Medium | The workflow runs only on `push` to `main`, so a pull request is never linted, tested or built before merge.                                                   | `.github/workflows/deploy.yml:3-6`             | Add a `pull_request` trigger, and put `if: github.event_name == 'push'` on the upload and deploy steps (or split into `ci.yml` + `deploy.yml`). |
| Medium | `npm run format:check` exists but CI never runs it, so unformatted code can land.                                                                              | `package.json:13`, `.github/workflows/deploy.yml:27-29` | Add `- run: npm run format:check` after lint.                                                                                       |
| Low    | No smoke test of the deployed site: a broken base path or a missing `404.html` would only show up when someone visits.                                         | `.github/workflows/deploy.yml:37-45`           | Add a final step that `curl`s `/`, one deep link and one cover under `page_url` and fails on a missing asset.                       |
| Low    | `VITE_BASE` is written in two places that must agree.                                                                                                          | `.github/workflows/deploy.yml:32`, `package.json:14` | Read it from one place (e.g. a `pages.base` field in `package.json`, or a default in `vite.config.ts` for production builds).       |

Checked and fine: Node 22 with npm cache, `npm ci`, lint → test → build order, `upload-pages-artifact`
on `dist`, `deploy-pages`, concurrency group `pages`, and the build writes `404.html` and `.nojekyll`.

## Live check

Done on the deployed build (`index-1ltNZy47.js`) right after the push of `c56022b`.

| Route                          | Status of the HTML         | Renders | Title                                        |
| ------------------------------ | -------------------------- | ------- | -------------------------------------------- |
| `/`                            | 200                        | ✓       | Chahhat Pandit                               |
| `/work/integrations-platform`  | 404 (Pages fallback)       | ✓       | Integrations Platform UI · Chahhat Pandit    |
| `/work/scheduled-integrations` | 404 (Pages fallback)       | ✓       | Scheduled Integrations · Chahhat Pandit      |
| `/work/integration-engine`     | 404 (Pages fallback)       | ✓       | Integration Engine · Chahhat Pandit          |
| `/projects/poster-studio`      | 404 (Pages fallback)       | ✓       | Poster Studio · Chahhat Pandit               |
| `/projects/ecommerce-brand`    | 404 (Pages fallback)       | ✓ (stub) | Chahhat Pandit (not unique)                 |
| `/projects/plant-app`          | 404 (Pages fallback)       | ✓       | Rootine · Chahhat Pandit                     |
| `/nope`                        | 404                        | ✓       | Page not found · Chahhat Pandit              |

- **Refresh on a deep link works.** `/projects/plant-app` loaded directly renders the Rootine prototype.
- **Every asset returned 200:** JS, CSS, the three office covers, `resume.pdf` and the favicon.
- **Fonts load per page:**
  - Home: Pixelify Sans + Space Mono
  - Poster Studio: Bricolage Grotesque + IBM Plex Sans/Mono
  - Rootine: Instrument Serif + Manrope
- **The only console errors** are the browser logging the 404 status of the fallback HTML documents, one per deep link. That status is the SEO finding above.
