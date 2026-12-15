# Build prompts for Claude Code

Paste these **one at a time**. After each one, check the result in the browser, then commit before moving on. If something's wrong, fix it in the same step before starting the next.

**Before you start**

1. Put these in your `Portfoilio` folder (the repo root):
   - `CLAUDE.md` at the top level
   - `docs/portfolio-build-spec.md` (move the spec into a `docs` folder)
   - `docs/designs/`: export each canvas board as a PNG (Share › Export) and drop them here
   - `project-covers/` (it gets moved into `public/` in step 1)
2. Open the folder in Claude Code.
3. Start each step in a fresh session (or run `/clear`). CLAUDE.md keeps the context.

Each prompt ends the same way on purpose: plan, wait, build, check, stop.

---

## Step 1: Project setup

```
Read CLAUDE.md and docs/portfolio-build-spec.md §1, §2b and §10.

Set up the project only:
- Vite + React 19 + TypeScript (strict) in this folder.
- Tailwind v4 with @tailwindcss/vite, and shadcn/ui init (new-york, CSS variables). Add: button card badge toggle-group slider input label switch dialog sheet tabs table tooltip separator sonner.
- react-router v7 with routes for "/", the 6 case-study routes and a 404, each a placeholder page showing its title.
- @fontsource fonts from §1, lucide-react, Vitest + Testing Library, ESLint + Prettier.
- GitHub Pages ready from day one (see "Hosting: GitHub Pages" in CLAUDE.md): `base` from VITE_BASE, router basename from import.meta.env.BASE_URL, 404.html copy + .nojekyll after build, and .github/workflows/deploy.yml (lint, test, build, deploy to Pages on push to main).
- Ask me for the repo name before setting VITE_BASE.
- src/content.ts exactly as in spec §10.
- Move project-covers/covers → public/covers and project-covers/brand → public/brand.

Show me the plan (files + commands) first and wait for "go". When done, run lint, test and build, tell me how to view it, and stop.
```

**Check:** `npm run dev` works and every route shows its title. Then do the one-time GitHub setup in "Deploying to GitHub Pages" at the end of this file, push, and open the live link. Deploying from step 1 means every later step goes live as soon as you push.

---

## Step 2: Themes and component variants

```
Read CLAUDE.md and spec §1 ("How shadcn/ui is used").

1. In src/index.css, define the four theme wrapper classes (.theme-pixel, .theme-shirty, .theme-rootine, .theme-studio) by setting shadcn's CSS variables (background, foreground, card, primary, primary-foreground, border, ring, radius) to the values in the spec.
2. Add cva variants: Button "pixel" (4px ink border, hard 4px 4px 0 shadow that collapses on press) and "glass"; Badge "chip".
3. Add a dev-only route /dev/ui that shows Button, Badge, Card, Input + Label (with an error state), Switch, ToggleGroup, Slider, Tabs and Table in all four themes side by side, at phone and desktop widths.

No other pages. Plan first, wait for "go", then lint/test/build, and stop.
```

**Check:** /dev/ui looks right in all four themes and on a phone-sized window.

---

## Step 3: Home page layout (no canvas yet)

```
Read CLAUDE.md, spec §2, §2a, §2c and the home design in docs/designs/.

Build the home page structure with a plain placeholder background (solid sky-blue → navy, no canvas yet):
- Nav: desktop links + Résumé; on phones, logo + Résumé + menu button opening a shadcn Sheet. Sticky pill bar after the hero.
- Hero: floating name (CSS keyframes, respects reduced motion), tagline, "View my work", "Résumé", "Skip to work »".
- About + Quick facts, Skills (3 cards), Selected work with two sub-sections (Office projects, Personal projects) using the 6 covers and linking to the routes, the "Also built" line, Experience, Contact, Footer with a "How I built this" Dialog.
- All copy from content.ts. Mobile-first: one column on phones per §2c.

Plan first, wait for "go". Check at 390 and 1440 px, then lint/test/build, and stop.
```

**Check:** the layout matches the canvas, the Sheet menu works on a phone, and keyboard Tab order makes sense.

---

## Step 4: The sky

```
Read CLAUDE.md and spec §3 and §2c ("Sky by scroll fraction").

Replace the placeholder background with SkyCanvas:
- Pure module sky.ts: colour stops, 2-octave value noise, 4×4 Bayer dither, returning an ImageData-sized pixel buffer for a given width/height. Unit tests for the colour interpolation and dither.
- A fixed full-screen canvas drawing the slice for the current scroll progress (0 = day top, 1 = night bottom), art pixel 4 px desktop / 3 px phone, pre-rendered once per resize.
- Clouds (drifting), sun, moon, stars (twinkling) per §3.
- Reduced motion: static sky.

Only the sky. Plan first, wait for "go", then lint/test/build, and stop.
```

**Check:** scrolling goes day → lavender/peach → orange → night with no hard stripes, on desktop and phone.

---

## Step 5: Meadow and night garden

```
Read CLAUDE.md and spec §4 (floating meadow island) and §6 (night garden).

- MeadowCanvas at the bottom of the hero: the floating grass island with ragged soil edge, roots, 3 layers of flowers (colours in the spec), gentle sway.
- GardenCanvas at the page bottom: ground, ~170 thin swaying plants, ~10 mushrooms (some glowing with a pulsing halo).
- Both aria-hidden, crisp pixels, pause when hidden, static with reduced motion.

Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 6: Butterflies and fireflies

```
Read CLAUDE.md and spec §4 (butterflies), §4b and §9 (sprite maps).

Build the creatures overlay:
- One fixed canvas, pointer-events none, creatures in page coordinates across the WHOLE page.
- 150 butterflies (4 shapes, 2 scales, 10 colour pairs, flapping) + 90 fireflies (glow by time of day). Phones: 60 + 40.
- Wander, flee the cursor (radii in §4b), scroll flurry, landing, avoid text cards and fade over them.
- Touch: tap scatters nearby creatures with a small pixel ripple.
- Pure steering logic in a .ts file with tests (flee direction, wrap-around).
- Reduced motion: still, no fleeing.

Plan first, wait for "go". Check it runs smoothly (~60 fps) and that nothing blocks clicking a button. Then lint/test/build, and stop.
```

---

## Step 7: Falling petals

```
Read CLAUDE.md and spec §5. Add falling petals spawned by scroll speed, pooled, densest below the meadow, fewer towards night. Off with reduced motion. Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 8: Cursors

```
Read CLAUDE.md, spec §7 and the cursor sprite maps in §9.

- Draw the sprites from the maps with a 1px white outline: dart frog, tapping frog hand (2 frames), bird (+ peck frame), firefly (+ glow).
- Pure useCursorPhase / cursorPhase(progress) with tests: day < 30%, evening 30–65%, night > 65%.
- Cursor layer follows the pointer (rAF), hotspot = top-left tip, ~250ms cross-fade between phases, hover state over a/button.
- Option B (one frog that changes) behind ?cursor=frog.
- "Normal cursor" Switch (saved in localStorage). Fine pointers only; normal cursor with reduced motion.

Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 9: Recruiter mode and finishing touches on home

```
Read CLAUDE.md and spec §2a.

- RecruiterMode context: "Skip to work" smooth-scrolls to Selected work, pauses creatures and petals, normal cursor, slim top bar (Work · Experience · Résumé ↓ · Email), "Exit recruiter mode". ?mode=recruiter supported, saved in localStorage.
- Résumé button always visible (top nav + sticky bar), downloading public/resume.pdf.
- "How I built this" dialog content per spec.

Plan first, wait for "go", then lint/test/build, and stop.
```

**Check:** the home page is complete. Test it on your real phone.

---

## Step 10: Case-study layout and the three office pages

```
Read CLAUDE.md, spec §2b and the three work entries in content.ts.

- CaseStudyLayout: top bar (← All work, title, Résumé), cover, title, one-line result, Role · Timeline · Team · Tools, sections (Problem, What I did, Result, What I learned), confidentiality note, prev/next, per-route <title> + meta, scroll restore to the work section, pixel 404 page ("This butterfly flew away").
- Office theme: calm fixed evening sky (no creatures), bird cursor.
- For each office project, draw its diagrams as React/SVG with fake names (architecture, flow, before/after as listed in "visuals").
- Make sure deep links work on GitHub Pages: links use the router basename and assets use import.meta.env.BASE_URL.

Plan first, wait for "go". Check deep links and refresh work with `npm run build && npm run preview`. Then lint/test/build, and stop.
```

---

## Step 11: Poster Studio

```
Read CLAUDE.md, the poster-studio entry in content.ts and docs/designs/ (Poster Studio board).

Build /projects/poster-studio in .theme-studio:
- Pure patterns/dots.ts, waves.ts, tiles.ts + rng.ts (mulberry32): settings → SVG shapes. Tests: same seed = same shapes.
- The tool: toolbar (file name, Undo, Export PNG that really downloads), ControlPanel (ToggleGroup pattern + palette, Slider density, seed + Shuffle, Input title with 22-char counter, Switch guides), PosterCanvas (SVG, guides). Undo stack.
- Phones: poster full width, controls in a bottom Sheet, sticky Shuffle/Undo bar.
- Then the case-study sections: problem, proto-personas, 5 decisions, flow + wireframe slots + usability Table, design-system states, code + GitHub link, learned, prev/next.

Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 12: Keep It Shirty, part 1 (identity)

```
Read CLAUDE.md, the ecommerce-brand entry in content.ts and the Keep It Shirty board in docs/designs/.

In .theme-shirty, build the top half of /projects/ecommerce-brand:
- HeartMark component from public/brand SVG paths (white/pink/forest).
- ShirtPlayground: SVG shirt with 6 colours, pop collar, undo top button, "Peek at the inseam" (stitched heart), add tote. Real buttons over the SVG.
- Brief cards, "The mark" with Show-construction toggle (golden circles), colourways, wordmark lockups, colour by the golden ratio (wheel, swatches, 61.8/23.6/9/5.6 bar, φ tints), type scale + Fibonacci spacing, "Pick a moment" Tabs restyling the same shirt.

Stop before the storefront. Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 13: Keep It Shirty, part 2 (storefront)

```
Read CLAUDE.md and the storefront part of the ecommerce-brand entry.

Build the storefront and the rest of the page:
- Stepper Shirt → Bag → Address → Done. Product page: colour ToggleGroup, size ToggleGroup with a disabled, crossed-out XXL, "Find my size" (pure sizeFinder.ts + tests), "Add to bag" with an inline error pointing to the finder, returns line. Bag, guest checkout with PIN Input (pure validatePin + tests, specific errors), Done screen. Sonner toast on add.
- Phones: image on top, sticky "Add to bag" bar, full-screen checkout steps.
- UX process, store component states, range, signatures, packaging slots, brand-to-code + GitHub, learned, prev/next.

Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 14: Rootine

```
Read CLAUDE.md, the plant-app entry in content.ts and the Rootine board in docs/designs/.

In .theme-rootine, build /projects/plant-app:
- Pure isThirsty.ts + status text + sorting, with tests (late, due, upcoming, just watered).
- RootineApp: Today list (thirsty first, Water, progress), PlantDetail (moisture, every/amount/light, tip, Water now), AddPlant (Label + Input with required-name error, interval ToggleGroup), glass tab bar. Inside a phone frame on desktop; full screen on phones.
- Leaf-shape background, glass recipe with ≥ 4.5:1 text. Then: problem/research/goal, personas, decisions + usability Table, user flow + slots, visual system, component states, code + GitHub, learned, prev/next.

Plan first, wait for "go", then lint/test/build, and stop.
```

---

## Step 15: Mobile pass

```
Read CLAUDE.md and spec §2c. Don't add features. Go through every route at 360, 390 and 768 px and fix layout bugs only: overflow, overlapping text, tap targets under 44px, sticky bars covering content, safe-area padding. List each fix with before/after. Then lint/test/build, and stop.
```

---

## Step 16: Accessibility and performance pass

```
Read CLAUDE.md. Don't add features. Run Lighthouse (mobile + desktop) on "/" and each case study and fix issues until accessibility ≥ 95 and performance is reasonable. Check keyboard-only use, focus rings, labels, contrast on glass, reduced motion, and that the creatures never block clicks. Report scores before and after. Then lint/test/build, and stop.
```

---

## Step 17: README and final deploy

```
Read CLAUDE.md ("Hosting: GitHub Pages") and spec §10b.
- Write README.md for reviewers: screenshot, the live GitHub Pages link, what the site is, stack, "How I built this" highlights (sky noise + dither, creature steering, seeded posters, size finder), folder map, how to run, test and deploy.
- Check the deploy workflow end to end: every route loads on the live site, refresh works on a deep link, covers and fonts load, no 404s in the console.
- Add the live link to content.ts (footer, "How I built this") and turn the GitHub buttons on with the real repo URLs.
Don't change features. Stop.
```

---

### If a step goes wrong

```
Step [N] has a problem: [describe what you see, where, at what screen width].
Find the cause before changing anything, explain it, propose the smallest fix, and wait for "go". Don't touch other features.
```

---

## Deploying to GitHub Pages (one-time setup)

1. **Create the repo** on github.com, public. Choose the name:
   - `<your-username>.github.io`: the site lives at `https://<your-username>.github.io/` (cleanest link)
   - or any name, e.g. `portfolio`: the site lives at `https://<your-username>.github.io/portfolio/`
2. Tell Claude Code the repo name in step 1 so it sets `VITE_BASE` (`/` for the first option, `/portfolio/` for the second).
3. **Push the code**, from the `Portfoilio` folder:
   ```
   git init
   git add .
   git commit -m "chore: project setup"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
4. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. Open the **Actions** tab and wait for the "Deploy to GitHub Pages" run to go green. The live link appears on the run and in Settings → Pages.
6. After that, every `git push` to `main` redeploys automatically. If a run fails, the site keeps the last good version. Open the failed run, copy the error and give it to Claude Code with the "If a step goes wrong" prompt.

**Optional custom domain:** Settings → Pages → Custom domain (e.g. `chahhat.dev`), then add `public/CNAME` with the domain and set `VITE_BASE` to `/`.

**Before pushing:** `.gitignore` must include `node_modules`, `dist` and `.DS_Store`. `public/resume.pdf` is public once pushed, so use a version of your résumé without your phone number.
