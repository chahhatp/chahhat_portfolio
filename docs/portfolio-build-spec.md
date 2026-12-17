# Pixel Garden Portfolio: build spec

Build an interactive, single-page portfolio website for **Chahhat Pandit**, a **full-stack developer with a strong design and UX side**.
Positioning: *"Full-stack developer · I design what I build."* The site targets **full-stack, frontend and design-engineer roles**. It doesn't claim a graphic-design career: the site itself is the design proof.
The whole page is pixel art. Scrolling down is a journey from a **sunny day** to an **orange-blue evening** to a **night garden**.

A static design preview has already been approved. This document describes everything needed to build the real, interactive version.

---

## 1. Tech stack and project setup

The code is part of the portfolio (reviewers will read it on GitHub), so use a modern, recognisable stack and keep it clean.

- **React 19 + TypeScript (strict) + Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`) for all styling. No separate CSS files beyond `src/index.css` (Tailwind import, theme tokens, keyframes).
- **shadcn/ui** (style "new-york", CSS variables on, `components.json` committed) for UI components, built on Radix. Run `npx shadcn@latest init` then add: `button card badge toggle-group slider input label switch dialog sheet tabs table tooltip separator sonner`.
- **react-router** (v7, data or declarative mode) for the case-study routes.
- **lucide-react** for icons (download, arrow, menu, github, undo). Pixel art stays in canvas/SVG.
- **Fonts** self-hosted with `@fontsource/*`: Pixelify Sans, Space Mono (site); Fraunces, DM Sans (Keep It Shirty); Instrument Serif, Manrope (Rootine); Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono (Poster Studio).
- **Vitest + React Testing Library** for tests; **ESLint + Prettier**; GitHub Actions running lint, tests and build.
- All pixel art is **drawn procedurally on `<canvas>`** from the sprite maps and palettes in this file, inside React components with `useRef` + `useEffect` + `requestAnimationFrame` (clean up on unmount; pause when the tab is hidden).
- Content lives in **one data file**: `src/content.ts`.
- Deployed to **GitHub Pages** with a GitHub Actions workflow (see CLAUDE.md, "Hosting: GitHub Pages"): Vite `base` from `VITE_BASE`, router `basename` from `import.meta.env.BASE_URL`, `404.html` copy of `index.html` for deep links, `.nojekyll`.

### How shadcn/ui is used

- **Themes per page with CSS variables.** shadcn components read `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--card`, `--border`, `--ring`, `--radius`. Each area sets its own values on a wrapper class, so the SAME components look native everywhere:
  - `.theme-pixel` (home + office pages): cream cards `#FFF8F0`, ink `#2B2D42`, primary pink `#FF5FA2`, radius 0, Pixelify Sans headings.
  - `.theme-shirty`: cream `#FFF3ED`, forest `#0E3A29`, primary heart pink `#E0007A`, radius pill.
  - `.theme-rootine`: glass surfaces, primary leaf `#3F6B33`, linen text, radius 21px.
  - `.theme-studio`: paper `#F4F1EA`, ink `#161616`, primary signal blue `#2D4BFF`, radius 8px.
- **Extend components with `cva` variants** rather than one-off styles, e.g. `Button` gets `variant: "pixel"` (4px ink border + hard `4px 4px 0` shadow that collapses on press) and `variant: "glass"`; `Badge` gets `"chip"`.
- Component map:
  - **Button**: every CTA and button
  - **Card**: about, skills, project cards and case-study panels
  - **Badge**: skill chips, role chips, Work/Personal tags
  - **Sheet**: mobile navigation menu; Poster Studio controls on phones
  - **Dialog**: "How I built this", the recruiter-mode intro
  - **ToggleGroup**: Poster Studio pattern and palette, shirt colour, size chips, moments, Rootine interval
  - **Slider**: Poster Studio density
  - **Input + Label**: poster title, Rootine plant name, PIN code, each with error text wired to `aria-describedby`
  - **Switch**: golden-ratio guides, "Normal cursor", recruiter mode
  - **Tabs**: the "Pick a moment" picker
  - **Table**: usability test tables
  - **Tooltip**: icon-only buttons
  - **Sonner** (toast): "Exported poster-0042.png", "Added to bag"

### Structure

```
src/
  main.tsx, App.tsx            // router + layout
  index.css                    // @import "tailwindcss"; theme tokens; keyframes
  content.ts                   // all text content
  lib/utils.ts                 // cn()
  components/ui/*              // shadcn components (generated, then lightly extended)
  site/
    Home.tsx                   // sections
    Nav.tsx                    // desktop links + mobile Sheet
    sky/ SkyCanvas.tsx, sky.ts // noise-warped dithered sky (section 3)
    MeadowCanvas.tsx, GardenCanvas.tsx
    creatures/ Creatures.tsx, butterflies.ts, fireflies.ts, petals.ts
    cursor/ Cursor.tsx, sprites.ts, useCursorPhase.ts
    RecruiterMode.tsx          // context + ?mode=recruiter
    CaseStudyLayout.tsx        // shared case-study frame (top bar, prev/next)
  projects/
    office/ OfficeCaseStudy.tsx, diagrams/*.tsx
    poster-studio/ PosterStudio.tsx, ControlPanel.tsx, PosterCanvas.tsx, patterns/*.ts, rng.ts
    keep-it-shirty/ HeartMark.tsx, Shirt.tsx, ShirtPlayground.tsx, Storefront/*.tsx, sizeFinder.ts, tokens.ts
    rootine/ RootineApp.tsx, TodayList.tsx, PlantDetail.tsx, AddPlant.tsx, isThirsty.ts
  **/*.test.ts(x)
public/ covers/, brand/, resume.pdf
```

---

## 2. Page layout (desktop reference: 1440 px wide, ~3800 px tall)

The canvas background is fixed full-screen behind the content. What it draws depends on the scroll position (0 = top of page, 1 = bottom).

| Scroll zone | Time of day | Content on top |
|---|---|---|
| 0 – 900 px | **Day** | Nav, floating name, tagline, 2 buttons, butterflies, flower meadow |
| 900 – 2000 px | **Day → evening** | About card, Skills cards |
| 2000 – 3000 px | **Evening → night** | Selected work (project grid with filters) |
| 3000 – 3800 px | **Night** | Experience, Contact card, footer on the garden floor |

### Sections and content (all text is placeholder: fill from resume later)

1. **Nav** (top, not sticky on hero; becomes a small sticky pill bar after the hero)
   - Logo badge `CP` (initials) + links: About, Skills, Work, Contact (Contact is the pink accent button).
   - **Résumé download button**, always visible in both the top nav and the sticky bar: a small pixel button with a download icon, linking to `content.resumeUrl` (a PDF, with the `download` attribute). It should always be one click away.
   - **"Skip to work" / recruiter mode** (see section 2a).
2. **Hero**
   - Name: **`Chahhat Pandit`** (mixed case) in **white**, Pixelify Sans Bold 96 px (`lg:text-8xl`; 72 px on tablets), letter-spacing 4px.
     - Hard pixel shadow `6px 6px 0 #3B82C4` + faint "ground" shadow `0 34px 0 rgba(43,45,66,0.10)`.
     - **Floats in the air:** slow bob (translateY ±8 px, ~4 s ease-in-out loop) with a tiny 1° tilt. The faint shadow shrinks or grows opposite to the bob.
   - Tagline: `Senior full-stack developer · Design-led, from Figma to production` (white, Space Mono Bold 20 px (`md:text-xl`), shadow `2px 2px 0 #3B82C4`).
   - Button: **View my work** (pink `#FF5FA2`, white text). The résumé lives only in the top nav and sticky bar. It has a 4 px `#2B2D42` border and a hard `4px 4px 0 #2B2D42` shadow. On press, the button moves 4 px down and right and the shadow disappears.
3. **About**: cream card (`#FFF8F0`, 4 px border, `8px 8px 0` hard shadow). Left: heading + 2 short paragraphs. Right: a "Quick facts" box (`#DFF1FF`) with Based in, Education, and "Open to: full-stack & graphic design roles".
4. **Skills**: white heading with shadow `#B9607A`. Three cream cards side by side:
   - **Full-stack**: tag chips in `#BFE6FF`.
   - **Design & UX**: tag chips in `#FFD1E8`.
   - **AI-assisted dev**: tag chips in `#DCF7C8`.
5. **Selected work**: heading + subtitle *"Each project has its own page."* Then **two sub-sections**, each with a pixel sub-heading and a row of 3 cards: **Office projects** (*"At MasterControl"*: the 3 work projects) and **Personal projects** (*"UI/UX design + code, made on my own"*: the 3 personal projects). No filter pills. Under both, one line: *"Also built: a Figma-to-code pipeline with MCP · Connect IDE for Domo (33% faster) · Integrations AI, 2nd place at the Masters Hackathon 2025"*. The nav's Work link scrolls to Selected work.
   - Card: `#1A1C40` background, 4 px coloured border (rotate through `#FFB3D1`, `#9EF01A`, `#FFD23F`, `#4FF0D0`, `#FF9E5E`, `#B9A8FF`).
   - **Visuals (no real screenshots)**: MasterControl and Domo screens are confidential, so no project uses real screenshots. Instead:
     - **Card cover**: a 16:9 **pixel-art illustration** of the project's idea. The finished covers are provided as PNGs in `public/covers/` (`marketplace.png`, `scheduled.png`, `engine.png`, `poster-studio.png`, `ecommerce-brand.png`, `plant-app.png`, each 320×180, shown with `image-rendering: pixelated`). Subjects (e.g. Marketplace = a little shop with integration "boxes" on shelves; Scheduled Integrations = a pixel clock and calendar; Integration Engine = conveyor belts moving data crates; Design-to-code = a Figma frame turning into code blocks; Connect IDE = two pixel characters editing one file with a merge arrow; Integrations AI = a robot frog reading a book).
     - **Inside the case study**: **redrawn, simplified mockups** of the key flows using made-up names and sample data (e.g. "Acme ERP", "Sample Integration"), plus **architecture and flow diagrams** (e.g. EventBridge Scheduler → Lambda → engine). These are drawn fresh, never traced from internal screens, and use no customer data or internal names beyond what's already in the résumé.
     - Add a small note on each case study: *"Visuals are recreated to respect confidentiality."*
   - Title, `[Type] · [Stack/Tools]`, and **a one-line result** in bold (e.g. "Cut page load time by 40%" or "Rebrand adopted across 12 stores"). Results come from the résumé and are never invented.
   - Role tag chips (e.g. "Design + Build", "Branding", "Backend").
   - Link: "View case study →" (in the border colour) goes to the project's **own page** (section 2b). The whole card is clickable too.
   - Hover: card lifts 4 px, and the border pixels "shimmer" with a small 2-frame animation.
   - **Show the design side of engineering work**: wherever possible, case studies include the UX thinking (user problem, flows, before/after screens, wireframes or sketches), not just the tech stack.
   - **Case study pages**: see section 2b.
6. **Experience**: 3-column row of cards (`rgba(20,22,52,0.85)`, 3 px border `#5B6BC9`) showing Role, Company and Dates.
7. **Contact**: centred dark card (`rgba(10,11,28,0.88)`, 4 px border `#FFE95C`). Heading **"Let's build something"** in `#FFF7A8`, email, and buttons: LinkedIn and GitHub (`#FFF7A8` background, dark text). No Résumé button here: it is in the top nav and sticky bar.
8. **"How I built this"**: a small link in the footer ("How I built this ✦" with a pixel icon) that opens a short panel. It's a quick proof of engineering skill for technical recruiters, so keep it to 5–6 bullet points plus a GitHub link to the site's source:
   - Vite + TypeScript, no framework, ~X KB of JS (fill in the real number at build time)
   - All art drawn procedurally on `<canvas>` from hand-made sprite maps, with no image assets
   - Organic sky: 2-octave value noise warps the colour lookup, with 4×4 Bayer ordered dithering
   - 150 butterflies with wander and flee steering, pre-rendered sprite cache, 60 fps
   - Scroll-driven day → night, cursors that change by phase
   - Accessibility: reduced-motion mode, touch fallback, keyboard focus, normal-cursor toggle
9. **Footer**: `© [Year] [Your name] · made of pixels` on the dark garden ground, plus the "How I built this" link.

### 2b. Case-study pages (separate links)

Every project has its **own URL** so it can be shared directly, works with the back button, and can be indexed by Google.

| Route | Project | Group |
|---|---|---|
| `/work/integrations-platform` | Integrations Platform UI | Work |
| `/work/scheduled-integrations` | Scheduled Integrations | Work |
| `/work/integration-engine` | Integration Engine | Work |
| `/projects/poster-studio` | Poster Studio | Personal |
| `/projects/ecommerce-brand` | E-commerce brand identity | Personal |
| `/projects/plant-app` | Plant-care app concept | Personal |

**Routing**
- A tiny client-side router using the History API (`pushState` + `popstate`), with no framework. Unknown routes show a pixel 404 page ("This butterfly flew away") with a link home.
- GitHub Pages fallback so a refreshed or shared link works: after `vite build`, copy `dist/index.html` to `dist/404.html` and add `dist/.nojekyll`. All links go through the router `basename`; all `public/` assets through `import.meta.env.BASE_URL`.
- Each route sets its own `<title>` (e.g. "Scheduled Integrations · Chahhat Pandit"), `meta description`, and Open Graph image (the cover).
- Going back to `/` from a case study restores the home scroll position at the work section.

**Page layout (same template for all 6)**
- The background is the **evening sky** (calm, fixed, no butterflies or petals) and the cursor is the **bird**. Low distraction, so people read.
- Top bar: "← All work", the project title, and the Résumé button.
- Header: the big pixel cover, title, one-line result, and a meta row: **Role · Timeline · Team · Tools**.
- Sections in a readable column (max 720 px, Space Mono 17 px, line-height 1.7, dark text on cream cards):
  1. **The problem**
  2. **What I did**: for work projects, the redrawn mockups and diagrams; for personal ones, sketches → drafts → final.
  3. **Result**
  4. **What I learned** (1–3 bullets)
- Work projects end with the note *"Visuals are recreated to respect confidentiality."*
- Footer: **← Previous project / Next project →** (pixel buttons) + "Back to all work".
- Page transition: a quick pixel "wipe" (8×8 blocks dissolve, ~300 ms; no animation with reduced motion).

### 2a. Recruiter mode ("Skip to work")

- A clearly visible pixel button in the hero, under the two main buttons and smaller: **"⏩ Skip to work"**. It's also the first item reachable with Tab (a skip link).
- Clicking it:
  1. Smooth-scrolls straight to **Selected work** (instant scroll if reduced motion is on).
  2. Turns on **recruiter mode**: pauses the butterflies, petals and fireflies, switches to the normal system cursor, and pins a slim bar at the top with **Work · Experience · Résumé ↓ · Email**.
  3. Shows a small "✕ Exit recruiter mode" button to bring all the effects back.
- Save the mode in `localStorage`. Support `?mode=recruiter` in the URL, so a link sent in a job application opens straight into it.

All pixel graphics use `image-rendering: pixelated`, and the canvas draws at a **base resolution of width/4** scaled up ×4 (1 art pixel = 4 screen px).

---

## 2c. Mobile view (designed, not just shrunk)

Design mobile-first with Tailwind breakpoints (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Test at **360, 390, 768, 1024 and 1440 px**.

**Home (390 px reference)**
- **Nav**: logo badge + Résumé button + a menu button that opens a shadcn **Sheet** with the links. The sticky pill bar after the hero shows Work · Résumé · Email.
- **Hero**: name on two lines (`Chahhat` / `Pandit`, 60 px Pixelify (`text-6xl`), same white + shadow + float). Tagline below. "View my work" becomes a full-width pixel button, with "Skip to work »" under them.
- **Art scale**: 1 art pixel = **3 screen px** on phones (4 on desktop), so the meadow, sprites and stars stay crisp but not huge.
- **Sky by scroll fraction**: phone pages are much taller, so the sky is mapped to scroll progress (0 → 1), not to fixed pixel positions. Day at the top, night at the bottom, on any screen.
- **Creatures**: 60 butterflies + 40 fireflies. **No custom cursor on touch**: a tap makes nearby butterflies and fireflies scatter, with a small pixel ripple where you tapped.
- **Sections**: everything is one column. About card and Quick facts stack; the three skills cards stack; project cards are one per row with the cover on top; experience cards stack; the contact card is full width. 16–20 px side padding; cards keep their pixel borders and shadows (shadow 4 px instead of 8 px).
- **Touch**: every tap target at least 44×44 px; `env(safe-area-inset-bottom)` padding on sticky bars.

**Case-study pages**
- **Office pages**: one column, diagrams scroll horizontally inside their card if they're wider than the screen.
- **Poster Studio**: the poster fills the width; the control panel moves into a bottom **Sheet** opened by a sticky "Controls" button, with Shuffle and Undo always visible in a sticky bottom bar.
- **Keep It Shirty**: the shirt playground scales to the width with controls under it; the storefront shows the product image on top, details below, and a **sticky "Add to bag" bar** at the bottom; checkout steps go full screen.
- **Rootine**: on phones the decorative phone frame disappears and the app fills the screen. It already is a phone. On desktop it stays in the frame.
- Tables (usability tests) scroll sideways inside their card.

## 3. Sky: smooth, organic day → evening → night

The sky must **not** change in straight horizontal stripes. Colours should merge in **random, cloud-like patches** and change **smoothly**.

### Colour stops (y in art pixels, page height = 950 art px)

| y | colour | moment |
|---|---|---|
| 0 | `#F4FBFF` | near-white top |
| 110 | `#BFE6FF` | light blue |
| 215 | `#8CCBF5` | day blue |
| 255 | `#9FC6F0` | |
| 290 | `#BDC3E6` | lavender |
| 320 | `#DDC2D2` | soft pink |
| 350 | `#F2C3A6` | peach |
| 380 | `#F8B57A` | golden orange |
| 415 | `#F2945A` | orange |
| 450 | `#D9776A` | coral |
| 490 | `#A3637F` | mauve |
| 535 | `#6A5290` | dusk purple |
| 600 | `#3A3A78` | deep blue |
| 700 | `#181A3C` | night |
| 950 | `#0A0B1C` | deep night |

### How to blend (this is what makes it organic)

For each art pixel `(x, y)`:

1. Warp the lookup position with smooth **value noise**, using 2 octaves with smoothstep interpolation:
   `n = (noise1(x,y) − 0.5) × 56 + (noise2(x,y) − 0.5) × 8`
   - noise1 has a grid cell of 70 × 46 art px, noise2 a cell of 24 × 16 art px.
2. `colour = interpolate(stops, y + n)`.
3. Quantise each channel to steps of 3 using a **4×4 Bayer ordered dither**:
   `c = floor(v / 3 + (bayer[y%4][x%4] + 0.5) / 16) × 3`
   This keeps the pixel look while the change stays smooth.
4. Pre-render the whole sky once to an offscreen canvas (and again on resize). Then draw the visible slice each frame.
5. Optional: drift the noise very slowly horizontally (~1 art px every 2 s) so the sunset gently breathes.

### Sky decorations

- **Clouds** (day zone): small pixel clouds made from overlapping circles, white with a `#D3ECFF` underside. They drift slowly sideways and wrap around the edges.
- **Sun** (evening, right edge, y ≈ 322): disc `#FFE29A`, rim `#FFC56B`, dithered glow `#FFD08A`. It sinks slightly as you scroll.
- **Stars** (from y ≈ 430 down, denser lower): 1 px dots in `#FFFFFF` / `#FFF2B3` / `#CFE3FF`, plus a few + shaped bright stars. Opacity follows how dark the sky is. **Twinkle**: random stars dim and brighten.
- **Moon** (left edge, y ≈ 600): crescent `#FFF4C9` with a faint dithered halo.

---

## 4. Hero: flower meadow and butterflies

### Floating meadow island

- The grass top sits at art y ≈ 200. It's a floating island: grass rows `#6FD15A`, `#4FB045`; soil `#8A5A3B` with `#6E4630` speckles; a wavy, ragged bottom edge with dangling roots and grass bits.
- Grass blades poke up 1–4 px (`#4FB045`, `#6FD15A`, `#3E9A3A`).
- **Flowers**: 3 depth layers (back: small and dense; front: tall and big), about 235 total.
  - Stems 1 px `#3E9A3A`, with an occasional leaf pixel `#5BC24A`.
  - Head types: **plus-daisy** (4 petals + centre), **tulip cup** (3×3 + 2 tips), **big round bloom** (5×5 diamond-ish + centre).
  - Petal colours: `#FF5FA2 #FFD23F #FF7B25 #9B5DE5 #FFFFFF #E63946 #4D9DE0 #FF9EC7 #F15BB5`
  - Centres: `#FFE45C #FFFFFF #7A3B00 #FFB000`
  - Flowers sway gently: offset the head by ±1 px on a slow sine with a random phase per flower.

### Butterflies (150; at least 100)

- **4 sprite shapes** (see section 9), **2 scales** (×1 and ×2 art px), **10 colour pairs**.
- Each butterfly flaps: switch between the open sprite and a "narrow" frame (squash the wings to 60% width) every 120–220 ms, randomised.
- Idle motion: a slow wander (Perlin-ish heading drift) plus a small vertical bob. They stay inside the hero zone and the meadow's air space, sometimes landing on a flower head for 1–3 s.
- They avoid the name/tagline/buttons area (soft push-out force) so text stays readable.
- **Flee the cursor**: within a radius of ~140 screen px, a butterfly gets a strong velocity away from the cursor plus a random sideways kick. It flaps faster for ~0.8 s, then calms down and slowly drifts back.
- Draw with `drawImage` from pre-rendered sprite canvases (one per shape × palette × scale × frame) for performance.

---

## 4b. Butterflies and fireflies roam the WHOLE page and flee the cursor

Butterflies and fireflies are **not** locked to the hero or the garden. They fly independently across **every section**, top to bottom, and both scatter away from the cursor.

**Setup**
- One `<canvas>` overlay, `position: fixed`, full viewport, `pointer-events: none`, above the background and below the cursor layer. It never blocks clicks.
- Every creature has a position in **page coordinates** (x across the page width, y anywhere from 0 to the full document height). Each frame, draw it at `y − scrollY`. Only update physics fully and draw the ones within ±1 viewport of the screen; the rest move on a cheap timer.
- Population (desktop): **150 butterflies + 90 fireflies**, spread over the whole page height. Phones: 60 + 40.

**Who lives where (soft rules, not walls)**
- Each creature has a "home band" it drifts back towards: butterflies are densest in the day zone and thin out through evening; fireflies are densest at night and thin out upwards. Both still wander into every section, so you'll meet a stray butterfly at night or a firefly in the afternoon.
- Brightness follows the sky: fireflies' glow is faint in daylight (alpha ×0.3), stronger at dusk, full at night. Butterflies dim slightly at night (×0.6), like silhouettes.

**Movement (steering behaviours)**
- **Wander**: heading drifts with smooth noise; speed 20–60 px/s for butterflies (flutter: a small sine bob plus flap frames), 8–25 px/s for fireflies (slow, floaty, with random pauses).
- **Independent**: every creature has its own seed, speed, wander rate and flap/blink timing, so nothing moves in sync.
- **Edges**: wrap around left and right; soft push back at the page's top and bottom.
- **Avoid content**: a gentle repulsion from text cards (cache the card rects on resize and scroll), plus 40% transparency when passing over a card, so text stays readable.
- **Flee the cursor**: within ~140 px (butterflies) or ~110 px (fireflies), add a strong velocity away from the cursor plus a random sideways kick. Butterflies flap faster for ~0.8 s; fireflies flash brighter and dart off. Then they calm down and resume wandering. Use page coordinates for the cursor too (`clientY + scrollY`).
- **Scroll flurry**: fast scrolling gives nearby creatures a small push in the scroll direction.
- **Landing**: butterflies sometimes land on a flower or a card edge for 1–3 s, then take off.

**Fallbacks**: reduced motion means creatures stay still (fireflies glow softly) and don't flee. Recruiter mode pauses them and hides 70%. Touch: a tap scatters creatures around the tap point.


- **Petals fall** as you scroll from the meadow: 1–3 px shapes in `#FFB3D1 #FF8FB8 #FFF0F6 #FFE08A #FF6FB5`.
  - Spawn rate scales with scroll speed. Petals fall with a gentle sideways sway and slow rotation (flip between 2 frames).
  - They are densest just below the meadow and become fewer towards night. A few still drift into the night zone.
- The background is tied to the scroll position: day at the top, evening in the middle, night at the bottom (the sky in section 3 already encodes this vertically).

---

## 6. Night garden (page bottom)

- **Ground** at art y ≈ 930: `#14241A` with `#1E3524` texture.
- **Thin plants**: about 170 one-pixel stems, 8–90 art px tall, slightly curved, colours `#2E5E3A #3F7A4A #24503A #4C8B55`, with leaf pixels every 4–6 px. They sway slowly on a sine wave.
- **Mushrooms** (about 10, varied sizes):
  - Red caps `#D7263D` with white dots; orange caps `#F08A4B` with `#FFE0B8` dots.
  - **Glowing** teal `#4FF0D0` and violet `#9B8CFF` caps with a dithered halo that **pulses** slowly.
  - Stems `#E9DCC4`.
- **Fireflies** (about 70): a 2×2 core `#FFF7A8`/`#FFE95C` with a soft radial halo (alpha ≈ 0.45 → 0). They drift along slow random paths, blink on and off with random timing, and are denser near the plants.

---

## 7. Custom cursors

**Hide the system cursor** (`cursor: none`) on desktop only, and draw the custom cursor in a fixed-position layer that follows `pointermove` (use `requestAnimationFrame`, no lag).
**Every cursor's click point is its top-left tip.** Keep it the same across all cursors so clicks never feel misaligned.

### Cursor by time of day

| Phase | Default cursor | Over links and buttons |
|---|---|---|
| **Day** | **Black poison dart frog** with blue spots and white eyes | The frog **reaches out its webbed hand and taps** (2-frame tap animation + white tap marks) |
| **Evening** | **Little blue bird** with an orange beak and a raised wing | Bird **pecks** (head-dip frame) |
| **Night** | **Glowing firefly** with a yellow abdomen and a halo | Firefly **glows brighter** and its halo grows |

- Switch phase based on the sky colour under the cursor (or the scroll position): day < 30%, evening 30–65%, night > 65% of page height. Tune by eye.
- **Cross-fade** cursors over ~250 ms (no sudden swap).
- All cursors have a 1 px white outline so they're visible on any background.

### Cursor option B (to compare): one frog that changes

Add a **dev toggle** (e.g. `?cursor=frog` in the URL, or a key such as `C`) to switch to:

- **Day**: the normal dart frog.
- **Evening**: the same frog with warm sunset rim light (orange edge pixels on the right side).
- **Night**: the same frog with glowing blue spots (spots become `#7FE3FF` with a small halo).

Both options must work so the owner can try them in the browser and pick one.

### Accessibility and fallbacks

- **Touch devices / no fine pointer** (`(pointer: coarse)`): no custom cursor. Instead, a tap makes nearby butterflies scatter.
- **`prefers-reduced-motion`**: normal system cursor, no petal falling, butterflies mostly still, no name bob, and the sky stays static.
- A small fixed **"Normal cursor" toggle** button in the corner (pixel styled, with an `aria-label`). Save the choice in `localStorage`.
- Keyboard focus: clear 3 px focus outlines (`#FF5FA2` on light backgrounds, `#FFE95C` on dark).
- Text contrast of at least 4.5:1: dark text on cream cards, and light text on the dark cards at night.

---

## 8. Performance

- One main `<canvas>` for the background (sky + meadow + garden + petals + fireflies + butterflies) and a separate small layer for the cursor.
- Pre-render static layers (sky, island, ground, plants at rest) to offscreen canvases. Only animate what moves.
- Pause animation when the tab is hidden (`visibilitychange`).
- Aim for 60 fps on a mid-range laptop. Use an object pool for petals.
- Responsive: see section 2c (Mobile view).

---

## 9. Sprite maps and palettes

Each character is 1 art pixel; `.` is transparent. Scale ×4 on screen (or ×2 art-scale for large butterflies).

### Butterflies (`w` = wing, `a` = wing accent, `b` = body `#2B2D42`)

```
A (5x4)        E (5x5)        B (7x7)          C (9x7)
ww.ww          .w.w.          ww...ww          www...www
wabaw          wawaw          waw.waw          waaw.waaw
.wbw.          wwbww          wawbwaw          waawbwaaw
..b..          .wbw.          wwwbwww          wwwwbwwww
               ..b..          .wwbww.          .wawbwaw.
                              wa.b.aw          .ww.b.ww.
                              ww...ww          ..w...w..
```

Wing / accent colour pairs:

```
#FF6FB5/#FFD1E8  #FFD23F/#FF8C42  #4D9DE0/#BDE4FF  #9B5DE5/#F15BB5  #FF7B25/#2B2D42
#FFFFFF/#9AD1F5  #2EC4B6/#CBF3F0  #E63946/#FFF1D6  #9EF01A/#38B000  #F15BB5/#FEE440
```

### Poison dart frog: default cursor (`k` = `#14141A`, `B` = `#2F8FFF`, `W` = white, `K` = black)

```
..kk....kk..
.kWWk..kWWk.
.kWKk..kKWk.
kkkkkkkkkkkk
kBkkkkkkkBkk
kkkBkkkBkkkk
kkkkkkkkkkBk
kBkkBkkkkkkk
.kkkkkBkkBk.
..kkkkkkkk..
```

### Poison dart frog: tapping hand (hover); `t` = white tap marks, `B` toe pad = `#2F8FFF`

```
t..t.............
.t...............
t..kk............
..kBBk...........
..kkkk...........
...kkkk..........
....kkkk..kk..kk.
.....kkkkkWWkkWWk
......kkkkWKkkKWk
.......kkkkkkkkkk
......kkBkkkkBkkk
......kkkkkBkkkkk
......kBkkkkkkkBk
.......kkkBkkkkk.
......kk.kk.kk.kk
```

Second tap frame: move the hand rows (0–5) 1 px down and right, and hide the `t` marks.

### Bird: evening cursor (`o` = `#F28C3B`, `k` = `#1E2340`, `b` = `#3D5AA8`, `L` = `#7FA6E8`, `W` = white, `w` = `#F4E7D6`)

```
oo.......kk...
ookkk...kLbk..
.kbWbk.kLbk...
.kbbbbkLbk....
..kbbbbbbk....
..kwwbbbbbk...
...kwwbbbbbk.k
....kwwbbbbbkb
.....kkkbbbbbk
........kkkkk.
```

Peck frame: shift rows 0–3 down 1 px.

### Firefly: night cursor (`k` = `#1A1A22`, `R` = `#E8553B`, `L` = `#CFE8FF` (wings), `d` = `#2C2C38`, `Y` = `#FFF27A` + halo `#FFE95C`)

```
k.k......
.kk......
.kRk.....
..kRRk...
.LkddkL..
LLkddkLL.
.LkddkL..
..kYYk...
..YYYY...
..YYYY...
...YY....
```

All cursors get a 1 px white outline (alpha ~0.9) around opaque pixels. The firefly's `Y` pixels also get a radial halo of radius ~3.5 art px.

---

### Firefly creature (the ones that roam the page, NOT the cursor)

Keep it **simple**: almost a dot, but it should just read as a bug. 5×3 art px, facing right; mirror it when flying left. Two wing frames, flipped every ~80 ms.

Colours: `Y` glowing tail `#FFF27A` (dim, between blinks: `#AA9846`) · `d` body `#3A3846` · `k` head `#282834` · `W` wing `#D6ECFF` at 65% alpha.

```
Wings up    Wings down
..WW.       .....
YYddk       YYddk
YY...       YYWW.
```

- **Glow** comes only from the `Y` tail pixels: a soft radial halo of radius ~4.5 art px, `#FFE95C`, alpha 0.6 → 0, drawn under the sprite.
- **Blink:** each firefly runs its own cycle of glow up (~250 ms) → hold (300–700 ms) → fade (~400 ms) → dark (1–3 s, random). About 1 in 4 does a double blink. While dark, the tail uses the dim colour; the tiny body stays faintly visible.
- **Visibility by time of day:** body alpha 0.5 in daylight, 1.0 at dusk and night; glow ×0.3 in daylight.
- **Fleeing:** flash to full glow, flap twice as fast, then resume blinking.
- Pre-render the 4 states (wings up/down × lit/dim) once per scale and use a cached halo sprite.

## 10. Content placeholders (`src/content.ts`)

```ts
export const content = {
  name: "Chahhat Pandit",
  initials: "CP",
  tagline: "Senior full-stack developer · Design-led, from Figma to production",
  about: [
    "I'm a full-stack developer who builds enterprise integration platforms end to end, from the screens customers click to the AWS services running behind them.",
    "At MasterControl I built the integrations platform frontend from scratch and helped design its UI, including a no-code marketplace that let customers self-install 20 integrations. I care about making complex tools simple for non-technical people, and this site is where I show the design side of that.",
  ],
  quickFacts: {
    basedIn: "Pune, India",
    education: "MS Computer Science, San Diego State University (2024) · B.Tech Computer Engineering, Dr. Babasaheb Ambedkar Technological University (2020)",
    experience: "~4 years (MasterControl, Persistent Systems)",
    openTo: "Full-stack, frontend & design-engineer roles",
  },
  skills: {
    fullstack: ["TypeScript", "JavaScript", "React", "Java", "Spring Boot", "Node.js", "Express", "Python", "Django",
                "AWS (Lambda, EventBridge, Fargate, CloudWatch, Secrets Manager)", "MySQL", "DynamoDB", "S3", "Docker",
                "Microservices", "REST / OpenAPI", "Event-driven workflows", "Grafana", "Jenkins"],
    design: ["Figma", "Design tokens", "UI design", "No-code UX", "Guided setup flows", "shadcn/ui", "Tailwind CSS", "Pixel art"],
    ai: ["Claude Code", "Cursor", "Codex", "Copilot", "MCP", "RAG"],
  },
  projects: [
    // ---------- WORK (MasterControl) ----------
    {
      slug: "integrations-platform", route: "/work/integrations-platform", group: "work",
      title: "Integrations Platform UI", cover: "/covers/marketplace.png",
      meta: "MasterControl · React, TypeScript, microservices (ADAPT platform)",
      result: "20 no-code integrations customers self-install",
      role: "Frontend lead for the Integrations tab: build + UI design support", timeline: "2024 – 2026", team: "[team size]",
      tools: ["React", "TypeScript", "Microservices", "AWS Secrets Manager", "Localization"],
      problem: "Customers needed to connect MasterControl to their ERP, HR, equipment, labeling, LMS, CMMS and database systems without writing code or waiting on engineers.",
      whatIDid: [
        "Built the integrations platform frontend from scratch on the ADAPT microservices platform and helped design the screens in the Integrations tab.",
        "Helped design a no-code marketplace: browse by category, read use cases, available actions and installation requirements, then self-install.",
        "Built a guided setup flow (General → Configuration). Credentials such as passkeys and private keys go to AWS Secrets Manager and are never sent back to the UI.",
        "Built operational views: a searchable status table, execution history with filtering, logs and summaries, Run Now, enable/disable, and a change-history panel showing who changed what and when.",
        "Designed the backend data structures and translation data for marketplace listings.",
      ],
      visuals: ["Redrawn marketplace grid with fake integrations", "Setup flow: 2 steps", "Status table + history panel", "User flow diagram: browse → install → monitor"],
      outcome: "20 self-installable integrations released to customers.",
      learned: ["[1–3 lessons in your words]"],
    },
    {
      slug: "scheduled-integrations", route: "/work/scheduled-integrations", group: "work",
      title: "Scheduled Integrations", cover: "/covers/scheduled.png",
      meta: "MasterControl · AWS EventBridge Scheduler, Lambda, Java/Spring Boot",
      result: "Plain-English schedules replace raw cron",
      role: "Designed and built end to end", timeline: "[dates]", team: "[team size]",
      tools: ["AWS EventBridge Scheduler", "AWS Lambda", "Java", "Spring Boot", "AWS SDK for Java", "React"],
      problem: "Integrations could only run when triggered manually or from a customer's ERP. Scheduling them meant writing 6-field cron expressions, which non-technical customers can't be expected to do.",
      whatIDid: [
        "Designed the end-to-end workflow: EventBridge Scheduler invokes a Lambda that triggers each integration run.",
        "Replaced raw cron with friendly options such as every 30 minutes, every weekend, or the 1st or nth day of each month.",
        "The Spring Boot backend converts those choices into EventBridge cron expressions using the AWS SDK for Java.",
        "Customers can start and stop schedules from the UI, and every change is recorded in the integration's history panel.",
        "The IDs, configurations and data structures each scheduled run needs are stored in AWS Secrets Manager.",
      ],
      visuals: ["Before/after: cron string vs. friendly picker", "Architecture: Scheduler → Lambda → Engine", "Schedule on/off + history entries"],
      outcome: "Customers schedule integrations in plain language, alongside manual and ERP-triggered runs.",
      learned: ["[1–3 lessons in your words]"],
    },
    {
      slug: "integration-engine", route: "/work/integration-engine", group: "work",
      title: "Integration Engine", cover: "/covers/engine.png",
      meta: "MasterControl · Java, Spring Boot, AWS Fargate, SQL, Grafana, CloudWatch",
      result: "~10,000 workflow runs a day",
      role: "Backend engineer", timeline: "2024 – 2026", team: "[team size]",
      tools: ["Java", "Spring Boot", "AWS Fargate", "SQL", "Swagger/OpenAPI", "Grafana", "CloudWatch"],
      problem: "Customers needed to bring third-party data from systems such as Amazon S3, SSH servers, Oracle and MongoDB into MasterControl, securely and at scale.",
      whatIDid: [
        "Contributed to the Spring Boot Integration Engine running scheduled and event-driven workflows.",
        "Implemented per-integration container execution on AWS Fargate for long-running jobs and batches of 10k+ records per run.",
        "Designed a low-code integration framework (JavaScript + JSON configs) for user-defined integrations, reducing custom development.",
        "Built backend APIs and complex SQL for execution tracking, transformation and reporting, with API-first design (Swagger/OpenAPI).",
        "Added observability with Grafana dashboards and CloudWatch, and built reusable modules (MX, AQEM, TEMDB, CSV parser, logging).",
      ],
      visuals: ["Architecture diagram: triggers → engine → Fargate tasks → sources", "Sample JSON config (fake)", "Redrawn monitoring dashboard"],
      outcome: "~10,000 daily workflow executions, serving 20–30 customers after GA.",
      learned: ["[1–3 lessons in your words]"],
    },
    // ---------- PERSONAL ----------
    {
      slug: "poster-studio", route: "/projects/poster-studio", group: "personal",
      title: "Poster Studio", cover: "/covers/poster-studio.png",
      meta: "UI/UX + build · Figma, React, SVG",
      result: "A design tool: 5 controls, live preview, undo",
      role: "UI/UX designer + developer", timeline: "[dates]", team: "Solo",
      tools: ["Figma", "React", "TypeScript", "SVG"],
      // Own theme: studio paper #F4F1EA, ink #161616, signal blue #2D4BFF (actions), highlight #FFD23F.
      // Bricolage Grotesque (display) + IBM Plex Sans / Mono (UI). 1px ink borders, radius 8, hard 8px ink shadow on the app frame.
      sections: [
        "Hero + 'View the code on GitHub'",
        "WORKING TOOL (the centrepiece): toolbar (file name poster-NNNN.png, Undo, Export PNG) + control panel (Pattern segmented: Golden dots / Waves / Tiles; Palette: Garden, Shirty, Rootine, Mono; Density slider 20–100; Seed with Shuffle; Title input max 22 chars with counter; 'Show golden-ratio guides' checkbox) + live A-ratio SVG poster printed with 'No. 0042 · pattern · palette'. Seeded RNG (mulberry32) so settings = poster. Undo stack for pattern/palette/seed. Export downloads a real PNG in the build.",
        "Problem / research [placeholder] / goal",
        "Two proto-personas (design student, developer), marked 'confirm with interviews'",
        "Five design decisions: visible seed, five controls only, undo everything, live preview, guides on demand",
        "Flow chips + wireframe slots + usability test table [placeholders]",
        "Design system: button (default/hover/focus/disabled), segmented control, text field (default/focus/limit), tokens",
        "Code: component tree + pure pattern functions, GitHub link",
        "What I learned + prev (Integration Engine) / next (Keep It Shirty)",
      ],
      learned: ["[...]"],
    },
    {
      slug: "ecommerce-brand", route: "/projects/ecommerce-brand", group: "personal",
      title: "E-commerce brand", cover: "/covers/ecommerce-brand.png",
      brand: "Keep It Shirty",
      meta: "Brand identity · Figma, Illustrator",
      result: "Logo, store, packaging and social, as one system",
      role: "Brand designer", timeline: "[dates]", team: "Solo",
      tools: ["Figma", "Illustrator"],
      // IDENTITY (v2), built on the golden ratio. No pink-second-button signature any more.
      // Logo: a heart drawn in ONE continuous thread that ends in a button (monoline, round caps).
      //   Built on circles: big lobe R, small loop R/φ, button R/φ³, stroke R/φ⁴. Copy the exact SVG paths
      //   from public/brand/heart-mark-{white,pink,forest}.svg.
      // Signature: the heart mark stitched inside the side seam (inseam) of every shirt.
      // Palette: golden-angle hues from heart pink 327°: tangerine +2×137.5° (19.8°), forest +3×137.5° (157.3°).
      //   heart-pink #E0007A · forest #0E3A29 · tangerine #FF6214 · cream #FFF3ED · pink-ink #B00060
      //   φ tints of pink: #F25BAD #F79ACD #FAC1E0 #FCD8EC
      //   Area split: 61.8% cream / 23.6% pink / 9% forest / 5.6% tangerine.
      //   Text: white on pink (4.7:1), forest on cream (11.7:1), pink-ink on cream (6.4:1).
      // Type: Fraunces (700/900) + DM Sans, scale 16 · 26 · 42 · 68 · 110. Spacing 8 · 13 · 21 · 34 · 55 · 89.
      // Pattern: dashed "running stitch" lines in pink as dividers. Pill buttons.
      sections: [
        "Hero: small heart mark, 'Keep It Shirty', 'One shirt for every time, everywhere.', chips, plus an INTERACTIVE SHIRT on a pink panel",
        "Interactive shirt: 6 colours (Heart pink, Blush, Forest, Tangerine, Cotton white, Pink stripe); pop the collar; undo the top button; 'Peek at the inseam' reveals the stitched heart on the side seam; 'Add the tote' (tote with the heart mark). Real <button>s overlay the SVG.",
        "Brief: problem / idea / who it's for",
        "The mark: big logo with a 'Show the construction' toggle drawing the golden circles (R, R/φ, button), plus 4 colourways (white on pink, pink on forest, app icon, forest on blush) and 2 wordmark lockups",
        "Colour by the golden ratio: colour wheel showing the 137.5° steps, swatches, the 61.8/23.6/9/5.6 area bar, and the φ tint scale",
        "Type scale (16×φ) + Fibonacci spacing bars + voice",
        "Pick a moment (interactive): the same shirt restyles for office, café, airport, night out",
        "The range: The Everyday, The Weekend, The Office + The Tote (photo slots)",
        "Signatures: heart in the inseam, named after moments, doorstep returns",
        "Packaging & social (photo slots)",
        "STOREFRONT UX (working): browser-frame shop with a progress stepper (Shirt → Bag → Address → Done). Product page: colour dots, size chips XS–XL plus a crossed-out sold-out XXL, 'Not sure? Find my size' finder (usual size + Relaxed / Extra roomy → our pick + 'Use M'), 'Add to bag' with an inline error pointing to the finder if no size, returns promise under the button. Bag: item, free shipping + returns, Keep shopping / Checkout. Address: guest checkout, 6-digit PIN code field with specific inline errors. Done: pink confirmation with the heart mark.",
        "UX process: journey chips (reel → product → which size? → bag → guest checkout → doorstep), 4 decisions (size finder next to sizes, errors that help, no account wall, sold out not hidden), wireframe slots, usability test table [placeholders]",
        "Store components: size chip (rest/selected/focus/sold out), primary button states, field error",
        "From brand to code: φ tokens snippet + 'View on GitHub' (storefront in React + TypeScript)",
        "What I learned (3 cards) + prev/next",
      ],
      assets: ["public/brand/heart-mark-*.svg", "real product photos when shot"],
      learned: ["[...]"],
    },
    {
      slug: "plant-app", route: "/projects/plant-app", group: "personal",
      title: "Plant-care app concept", appName: "Rootine", cover: "/covers/plant-app.png",
      meta: "Product design · Figma, React prototype",
      result: "From idea to a clickable prototype",
      role: "Product designer + developer", timeline: "[dates]", team: "Solo",
      tools: ["Figma", "React", "TypeScript"],
      // Own theme (not the pixel template): GLASS UI in greens and browns.
      // Page ground #1C2618 with big flat leaf shapes (moss #2F4A2A, fern #5E8C4A, soil #6B4A2F, clay #B9835A) behind frosted panels.
      // Dark glass: rgba(28,38,24,0.5) + blur(21px) + 1px border rgba(244,239,227,0.28), linen text #F4EFE3.
      // Light glass (inside the phone): rgba(244,239,227,0.78) + blur(21px) + 1px rgba(255,255,255,0.6), bark text #2A1D12.
      // Actions: leaf #3F6B33 with white text; secondary sage #A9C49A with bark text. Fonts: Instrument Serif + Manrope.
      sections: [
        "Hero: 'Rootine', 'Water on time, every time.', chips + a WORKING PHONE PROTOTYPE",
        "Phone: Today list (thirsty plants first, Water button, progress bar), plant detail (moisture %, every / amount / light, tip, Water now), Add plant form (name required with inline error, interval 3/5/7/14 days), glass tab bar",
        "Problem / research / goal (dark glass cards)",
        "User flow: nudge → Today list → water + tap → plant page, plus slots for sketches, wireframes, test notes",
        "Visual system: 8 swatches (Moss, Leaf, Fern, Sage, Bark, Soil, Clay, Linen), the glass recipe, the readability rule, type",
        "Who it's for: two proto-personas (busy beginner, plant parent), marked 'confirm with interviews'",
        "Design decisions: thirsty first, kind not guilty, one button per row, progress you can feel + usability test table [placeholders]",
        "Components and states: the plant row in 4 states (thirsty / due / done / upcoming), Water button (default/pressed/focus), Done chip, name field with error",
        "Built, not just drawn: isThirsty() logic + .glass token, buttons 'View the code on GitHub' and 'Open the live prototype'",
        "What I learned + prev (E-commerce brand) / next (Integrations Platform UI)",
      ],
      learned: ["[...]"],
    },
  ],
  alsoBuilt: [
    "Figma-to-code pipeline with MCP (design tokens → production components)",
    "Connect IDE for Domo: real-time GitHub collaboration, 33% faster app",
    "Integrations AI: 2nd place, MasterControl Masters Hackathon 2025 (RAG prototype)",
  ],
  experience: [
    { role: "Software Engineer", company: "MasterControl", place: "Salt Lake City, USA", dates: "Jun 2024 – Jun 2026" },
    { role: "Software Engineer Intern", company: "MasterControl", place: "Salt Lake City, USA", dates: "May – Aug 2023" },
    { role: "Software Engineer", company: "Persistent Systems", place: "Pune, India", dates: "Nov 2020 – Jul 2022" },
  ],
  contact: {
    email: "chahhatp86@gmail.com",
    linkedin: "https://linkedin.com/in/chahhat-pandit-a28ab8131",
    // No GitHub button for now. Add one later, once this site's repo is public.
    // Phone number intentionally left off the public site.
  },
  resumeUrl: "/resume.pdf",
  sourceUrl: "[GitHub link to this site's code]",
};
```

When a project has no image yet, show a pixel placeholder box (`#2A2E66` with a label such as "Marketplace screens").

Keep the résumé PDF at `public/resume.pdf`. Don't show the phone number anywhere on the site.

---

## 10b. GitHub (reviewers will read the code)

One public repo, e.g. `github.com/<you>/portfolio`, that is pleasant to review:

```
portfolio/
  README.md            // screenshot, live link, 'how I built this', run steps
  src/
    site/              // pixel garden: sky, creatures, cursors, router
    projects/
      poster-studio/   // PosterStudio, ControlPanel, PosterCanvas, patterns/*.ts (pure) + tests
      keep-it-shirty/  // ProductPage, SizeFinder, Bag, Checkout + tests; tokens.ts (φ palette)
      rootine/         // TodayList, PlantDetail, AddPlant, isThirsty.ts + tests
    content.ts
  public/covers, public/brand
```

- Each personal project's prototype is a real, working component inside the site at its case-study route, so the case study and the code are the same thing.
- Every "View the code on GitHub" button links to that project's folder (e.g. `.../tree/main/src/projects/poster-studio`).
- Write a few tests per project: pattern functions return the same shapes for the same seed; the size finder's pick; `isThirsty` edge cases; PIN validation.
- Small, clear commits; ESLint + Prettier; TypeScript strict.
- `.github/workflows/deploy.yml`: on push to `main`, run lint, tests and build, then deploy `dist` to **GitHub Pages** (`upload-pages-artifact` + `deploy-pages`). The README shows the live `github.io` link and a deploy status badge.
- Once the repo is public, bring back a **GitHub** button in the nav and contact card.

## 11. Definition of done

- [ ] The page scrolls smoothly from day to evening to night, and the sky blends in organic, dithered patches (no hard stripes).
- [ ] 100–200 butterflies in 4 shapes, 2 sizes and 10 colour pairs flap, wander, and **flee the cursor**.
- [ ] Butterflies AND fireflies fly independently across **all sections** (not just the hero and garden), both flee the cursor, never block clicks, and dim over text cards.
- [ ] The name is white, floating and bobbing, and readable.
- [ ] Petals fall while scrolling.
- [ ] The night garden has thin swaying plants, mushrooms (some glowing), and blinking fireflies.
- [ ] The cursor is a dart frog that taps on clickable things, a bird in the evening, and a firefly at night, with option B (one changing frog) available through the dev toggle.
- [ ] Touch fallback, reduced-motion fallback, normal-cursor toggle and keyboard focus styles all work.
- [ ] Selected work has two sub-sections, Office projects and Personal projects, with 3 cards each.
- [ ] Project cards show their pixel cover, a one-line result and link to `/work/...` or `/projects/...`.
- [ ] All 6 case-study pages load directly by URL (refresh works), have unique titles and meta, and include prev/next and "Back to all work" links.
- [ ] "Skip to work" jumps to the projects and turns on recruiter mode (effects paused, normal cursor, slim top bar). `?mode=recruiter` works. The mode can be exited.
- [ ] The résumé download button is always visible (top nav and sticky bar).
- [ ] The "How I built this" panel opens from the footer and links to the source code.
- [ ] Poster Studio, the Keep It Shirty storefront and Rootine all work as real prototypes on their pages, with design-system/state sections and GitHub links to their folders.
- [ ] The repo has a README, tests for each project and a CI workflow.
- [ ] Runs at ~60 fps; Lighthouse accessibility ≥ 95.
- [ ] Built with React + TypeScript + Tailwind v4 + shadcn/ui; every interactive control is a shadcn component (or a cva variant of one); each page sets its theme through CSS variables.
- [ ] Mobile view works at 360/390/768 px as described in section 2c: Sheet menu, stacked sections, 3× art scale, tap-to-scatter, sticky bars on the case studies, Rootine full screen on phones.
- [ ] All text comes from `src/content.ts`, ready to be filled in from the résumé.
