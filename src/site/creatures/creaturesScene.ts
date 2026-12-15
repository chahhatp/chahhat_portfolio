/**
 * Canvas side of the creatures: one atlas of every butterfly frame plus the
 * firefly glow, a simulated world in page px, and a draw pass that steps the
 * world and paints whatever is on screen.
 */
import { buildAtlas, drawFrame, type SpriteAtlas } from "@/site/art/layers";
import { ART_PX_PHONE } from "@/site/art/pixels";
import { currentArtScale, measureViewport, type ArtRenderer } from "@/site/art/useArtCanvas";
import { allButterflyLooks, butterflyFrame, butterflyPixels } from "./butterflies";
import {
  blink,
  butterflyBrightness,
  darknessAt,
  fireflyBrightness,
  fireflyPixels,
} from "./fireflies";
import { overAny } from "./steering";
import { createCreatureInput, type CreatureInput } from "./input";
import {
  FIREFLY,
  POPULATION,
  RIPPLE_LIFE,
  bobOffset,
  createWorld,
  resizeWorld,
  stepWorld,
  type World,
} from "./world";

/** Opacity over text cards so the text stays readable (spec §4b). */
const OVER_CARD_ALPHA = 0.4;
/** Fireflies under reduced motion: a soft, steady glow. */
const STILL_GLOW = 0.7;
const RIPPLE_COLOR = "#FFFFFF";
const RIPPLE_RADIUS = { from: 2, to: 12 } as const;
/** Sprites this close past the viewport edge (screen px) are still drawn. */
const DRAW_MARGIN = 40;

interface CreaturesScene {
  /** Viewport size in art px. */
  width: number;
  height: number;
  scale: number;
  readonly butterflies: SpriteAtlas;
  readonly firefly: SpriteAtlas;
  readonly world: World;
  lastScrollY: number;
}

const pageSize = () => ({
  width: document.documentElement.clientWidth,
  height: document.documentElement.scrollHeight,
});

function createScene(width: number, height: number): CreaturesScene {
  const scale = currentArtScale();
  const page = pageSize();
  const population = scale === ART_PX_PHONE ? POPULATION.phone : POPULATION.desktop;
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
    firefly: buildAtlas([fireflyPixels()]),
    world: createWorld(page.width, page.height, population),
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

function drawCreatures(
  ctx: CanvasRenderingContext2D,
  scene: CreaturesScene,
  input: CreatureInput,
  scrollY: number,
  time: number,
  animate: boolean,
) {
  const { world, scale } = scene;
  const top = scrollY - DRAW_MARGIN;
  const bottom = scrollY + window.innerHeight + DRAW_MARGIN;
  const fade = (x: number, y: number) => (overAny(input.cards, { x, y }) ? OVER_CARD_ALPHA : 1);

  for (const f of world.fireflies) {
    if (f.y < top || f.y > bottom) continue;
    const lit = animate ? blink(time, f.blinkSpeed, f.blinkPhase) : STILL_GLOW;
    const flash = f.excited / FIREFLY.excitedFor;
    const glow = Math.max(fireflyBrightness(darknessAt(f.y, world.height)) * lit, flash);
    if (glow < 0.02) continue;
    ctx.globalAlpha = glow * fade(f.x, f.y);
    drawFrame(ctx, scene.firefly, 0, Math.round(f.x / scale), Math.round((f.y - scrollY) / scale));
  }

  for (const b of world.butterflies) {
    if (b.y < top || b.y > bottom) continue;
    const y = b.y - scrollY + (animate ? bobOffset(b, time) : 0);
    ctx.globalAlpha = butterflyBrightness(darknessAt(b.y, world.height)) * fade(b.x, b.y);
    drawFrame(
      ctx,
      scene.butterflies,
      butterflyFrame(b.look, b.frame),
      Math.round(b.x / scale),
      Math.round(y / scale),
    );
  }

  drawRipples(ctx, scene, scrollY);
  ctx.globalAlpha = 1;
}

/** The overlay's renderer; it owns the input tracker and reads it every frame. */
export function createCreaturesRenderer(): ArtRenderer<CreaturesScene> {
  const input = createCreatureInput();
  return {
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

      if (animate) {
        stepWorld(scene.world, {
          dt,
          time,
          viewTop: scrollY,
          viewHeight: window.innerHeight,
          pointer: input.pointer && { x: input.pointer.x, y: input.pointer.y + scrollY },
          taps: input.taps,
          scrollVelocity: dt > 0 ? (scrollY - scene.lastScrollY) / dt : 0,
          cards: input.cards,
          perches: input.perches,
        });
      }
      // Reduced motion: creatures hold still and taps don't scatter them.
      input.taps.length = 0;
      scene.lastScrollY = scrollY;

      ctx.clearRect(0, 0, scene.width, scene.height);
      drawCreatures(ctx, scene, input, scrollY, time, animate);
    },
  };
}
