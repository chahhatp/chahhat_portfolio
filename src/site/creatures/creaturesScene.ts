/**
 * Canvas side of the creatures: one atlas of every butterfly frame, one of
 * every firefly state plus its tail glow, one of every petal, a simulated
 * world in page px, and a draw pass that steps the world and paints whatever
 * is on screen.
 */
import { createRng, type Rng } from "@/lib/rng";
import { buildAtlas, drawFrame, type SpriteAtlas } from "@/site/art/layers";
import { ART_PX_PHONE } from "@/site/art/pixels";
import { currentArtScale, measureViewport, type ArtRenderer } from "@/site/art/useArtCanvas";
import { allButterflyLooks, butterflyFrame, butterflyPixels } from "./butterflies";
import {
  HALO_FRAME,
  LIT_THRESHOLD,
  allFireflyStates,
  butterflyBrightness,
  darknessAt,
  fireflyBodyAlpha,
  fireflyFrame,
  fireflyGlowFactor,
  fireflyPixels,
  haloPixels,
} from "./fireflies";
import {
  PETAL_POOL,
  allPetalSprites,
  clearPetals,
  createPetalPool,
  petalAlpha,
  petalFrame,
  petalX,
  spawnAttempts,
  spawnPetals,
  stepPetals,
  type Petal,
} from "./petals";
import { overAny } from "./steering";
import { createCreatureInput, type CreatureInput } from "./input";
import {
  RIPPLE_LIFE,
  bobOffset,
  createWorld,
  fireflyGlow,
  populationFor,
  resizeWorld,
  stepWorld,
  type DeviceHints,
  type World,
  keptWhenThinned,
} from "./world";

/**
 * Opacity over marked text (spec §4b said 0.4). Creatures already fly behind the
 * solid cards, so in practice this is how pale they turn passing behind the hero name.
 */
const OVER_CARD_ALPHA = 0.15;
/** Fireflies under reduced motion: wings still and a soft, steady glow. */
const STILL_GLOW = 0.6;
const RIPPLE_COLOR = "#FFFFFF";
const RIPPLE_RADIUS = { from: 2, to: 12 } as const;
/** Sprites this close past the viewport edge (screen px) are still drawn. */
const DRAW_MARGIN = 40;
const PETAL_SEED = 11;

interface CreaturesScene {
  /** Viewport size in art px. */
  width: number;
  height: number;
  scale: number;
  readonly butterflies: SpriteAtlas;
  /** The 4 firefly states × 2 facings, then the tail halo at {@link HALO_FRAME}. */
  readonly fireflies: SpriteAtlas;
  readonly world: World;
  readonly petalSprites: SpriteAtlas;
  readonly petals: Petal[];
  readonly petalRng: Rng;
  lastScrollY: number;
}

const pageSize = () => ({
  width: document.documentElement.clientWidth,
  height: document.documentElement.scrollHeight,
});

/** `deviceMemory` isn't in the DOM typings: it's Chromium-only. */
function deviceHints(): DeviceHints {
  const nav: Navigator & { deviceMemory?: number } = navigator;
  return { cores: nav.hardwareConcurrency || undefined, memoryGb: nav.deviceMemory };
}

function createScene(width: number, height: number): CreaturesScene {
  const scale = currentArtScale();
  const page = pageSize();
  const phone = scale === ART_PX_PHONE;
  const population = populationFor(phone, deviceHints());
  return {
    width,
    height,
    scale,
    butterflies: buildAtlas(
      allButterflyLooks().flatMap((look) => [
        butterflyPixels(look, false),
        butterflyPixels(look, true),
      ]),
    ),
    fireflies: buildAtlas([...allFireflyStates().map(fireflyPixels), haloPixels()]),
    world: createWorld(page.width, page.height, population),
    petalSprites: buildAtlas(allPetalSprites()),
    petals: createPetalPool(phone ? PETAL_POOL.phone : PETAL_POOL.desktop),
    petalRng: createRng(PETAL_SEED),
    lastScrollY: window.scrollY,
  };
}

function drawRipples(ctx: CanvasRenderingContext2D, scene: CreaturesScene, scrollY: number) {
  ctx.fillStyle = RIPPLE_COLOR;
  for (const ripple of scene.world.ripples) {
    const life = ripple.age / RIPPLE_LIFE;
    const radius = RIPPLE_RADIUS.from + (RIPPLE_RADIUS.to - RIPPLE_RADIUS.from) * life;
    const cx = ripple.x / scene.scale;
    const cy = (ripple.y - scrollY) / scene.scale;
    const steps = Math.ceil(Math.PI * 2 * radius);
    ctx.globalAlpha = 1 - life;
    for (let i = 0; i < steps; i++) {
      const angle = (i / steps) * Math.PI * 2;
      ctx.fillRect(
        Math.round(cx + Math.cos(angle) * radius),
        Math.round(cy + Math.sin(angle) * radius),
        1,
        1,
      );
    }
  }
}

/** Petals fall behind the creatures and fade over text cards like they do. */
function drawPetals(
  ctx: CanvasRenderingContext2D,
  scene: CreaturesScene,
  input: CreatureInput,
  scrollY: number,
) {
  const { scale } = scene;
  for (const p of scene.petals) {
    if (!p.active) continue;
    const x = petalX(p);
    const cardFade = overAny(input.cards, { x, y: p.y }) ? OVER_CARD_ALPHA : 1;
    ctx.globalAlpha = petalAlpha(p) * cardFade;
    drawFrame(
      ctx,
      scene.petalSprites,
      petalFrame(p),
      Math.round(x / scale),
      Math.round((p.y - scrollY) / scale),
    );
  }
  ctx.globalAlpha = 1;
}

function drawCreatures(
  ctx: CanvasRenderingContext2D,
  scene: CreaturesScene,
  input: CreatureInput,
  scrollY: number,
  time: number,
  animate: boolean,
  thinned: boolean,
) {
  const { world, scale } = scene;
  const shown = (index: number) => !thinned || keptWhenThinned(index);
  const top = scrollY - DRAW_MARGIN;
  const bottom = scrollY + window.innerHeight + DRAW_MARGIN;
  const fade = (x: number, y: number) => (overAny(input.cards, { x, y }) ? OVER_CARD_ALPHA : 1);

  world.fireflies.forEach((f, index) => {
    if (f.y < top || f.y > bottom || !shown(index)) return;
    const darkness = darknessAt(f.y, world.height);
    const cardFade = fade(f.x, f.y);
    const glow = animate ? fireflyGlow(f) : STILL_GLOW;
    const x = Math.round(f.x / scale);
    const y = Math.round((f.y - scrollY) / scale);

    // Glow first, from the tail only, so the bug sits on top of its light.
    const haloAlpha = glow * fireflyGlowFactor(darkness) * cardFade;
    if (haloAlpha > 0.01) {
      ctx.globalAlpha = haloAlpha;
      drawFrame(ctx, scene.fireflies, HALO_FRAME, x, y);
    }
    ctx.globalAlpha = fireflyBodyAlpha(darkness) * cardFade;
    const state = {
      frame: animate ? f.frame : 0,
      lit: glow >= LIT_THRESHOLD,
      mirrored: f.mirrored,
    };
    drawFrame(ctx, scene.fireflies, fireflyFrame(state), x, y);
  });

  world.butterflies.forEach((b, index) => {
    if (b.y < top || b.y > bottom || !shown(index)) return;
    const y = b.y - scrollY + (animate ? bobOffset(b, time) : 0);
    ctx.globalAlpha = butterflyBrightness(darknessAt(b.y, world.height)) * fade(b.x, b.y);
    drawFrame(
      ctx,
      scene.butterflies,
      butterflyFrame(b.look, b.frame),
      Math.round(b.x / scale),
      Math.round(y / scale),
    );
  });

  drawRipples(ctx, scene, scrollY);
  ctx.globalAlpha = 1;
}

export interface CreaturesRenderer extends ArtRenderer<CreaturesScene> {
  /** Recruiter mode: draw only 30% of the creatures (`RECRUITER_SHOWN`). */
  setThinned(thinned: boolean): void;
}

/** The overlay's renderer; it owns the input tracker and reads it every frame. */
export function createCreaturesRenderer(): CreaturesRenderer {
  const input = createCreatureInput();
  let thinned = false;
  return {
    setThinned: (value) => {
      thinned = value;
    },
    followsScroll: true,
    attach: input.listen,
    measure: measureViewport,
    // The world and sprites survive resizes; only the viewport numbers change.
    build: ({ width, height }, previous) => {
      if (!previous) return createScene(width, height);
      previous.width = width;
      previous.height = height;
      previous.scale = currentArtScale();
      return previous;
    },
    draw: (ctx, scene, time, animate, dt) => {
      const scrollY = window.scrollY;
      const page = pageSize();
      resizeWorld(scene.world, page.width, page.height);
      const scrollVelocity = dt > 0 ? (scrollY - scene.lastScrollY) / dt : 0;

      if (animate) {
        stepWorld(scene.world, {
          dt,
          time,
          viewTop: scrollY,
          viewHeight: window.innerHeight,
          pointer: input.pointer && { x: input.pointer.x, y: input.pointer.y + scrollY },
          taps: input.taps,
          scrollVelocity,
          cards: input.cards,
          perches: input.perches,
        });
        const view = {
          top: scrollY,
          height: window.innerHeight,
          width: page.width,
          pageHeight: page.height,
          meadowBottom: input.meadowBottom,
        };
        stepPetals(scene.petals, dt, view);
        const attempts = spawnAttempts(scrollVelocity, dt, scene.petalRng);
        spawnPetals(scene.petals, attempts, view, scene.petalRng);
      } else {
        // Reduced motion or recruiter mode: no falling petals at all.
        clearPetals(scene.petals);
      }
      // Reduced motion: creatures hold still and taps don't scatter them.
      input.taps.length = 0;
      scene.lastScrollY = scrollY;

      ctx.clearRect(0, 0, scene.width, scene.height);
      drawPetals(ctx, scene, input, scrollY);
      drawCreatures(ctx, scene, input, scrollY, time, animate, thinned);
    },
  };
}
