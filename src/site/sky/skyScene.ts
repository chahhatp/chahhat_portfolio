/**
 * Canvas side of the sky: pre-renders the static layers once per width,
 * then composes the visible slice plus moving decorations each frame.
 */
import {
  MOON,
  SUN,
  cloudX,
  generateClouds,
  generateStars,
  sliceOffset,
  starAlpha,
  sunY,
  type Cloud,
  type Star,
} from "./decor";
import { BAYER_4, SKY_HEIGHT, hexToRgb, renderSky } from "./sky";

type Layer = HTMLCanvasElement;
type Paint = { color: string; alpha: number } | null;

const SUN_DISC = "#FFE29A";
const SUN_RIM = "#FFC56B";
const SUN_GLOW = "#FFD08A";
const MOON_LIGHT = "#FFF4C9";
const CLOUD_TOP = "#FFFFFF";
const CLOUD_UNDERSIDE = "#D3ECFF";

export interface SkyScene {
  readonly width: number;
  readonly sky: Layer;
  readonly sun: Layer;
  readonly moon: Layer;
  readonly stars: readonly Star[];
  readonly clouds: readonly { cloud: Cloud; sprite: Layer }[];
}

/** Draws a sprite pixel by pixel into a fresh offscreen canvas. */
function pixelLayer(width: number, height: number, paint: (x: number, y: number) => Paint) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const ctx = layer.getContext("2d");
  if (!ctx) return layer;
  const image = ctx.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = paint(x, y);
      if (!p) continue;
      const [r, g, b] = hexToRgb(p.color);
      image.data.set([r, g, b, Math.round(p.alpha * 255)], (y * width + x) * 4);
    }
  }
  ctx.putImageData(image, 0, 0);
  return layer;
}

/** Ordered-dither test: true on roughly `strength` of the pixels. */
const dithered = (x: number, y: number, strength: number) =>
  (BAYER_4[y & 3][x & 3] + 0.5) / 16 < strength;

function sunLayer(): Layer {
  const half = SUN.radius + SUN.glow;
  return pixelLayer(half * 2 + 1, half * 2 + 1, (x, y) => {
    const d = Math.hypot(x - half, y - half);
    if (d <= SUN.radius - 1) return { color: SUN_DISC, alpha: 1 };
    if (d <= SUN.radius) return { color: SUN_RIM, alpha: 1 };
    const strength = 1 - (d - SUN.radius) / SUN.glow;
    return dithered(x, y, strength * 0.8) ? { color: SUN_GLOW, alpha: 0.85 } : null;
  });
}

function moonLayer(): Layer {
  const half = MOON.radius + MOON.halo;
  return pixelLayer(half * 2 + 1, half * 2 + 1, (x, y) => {
    const d = Math.hypot(x - half, y - half);
    const shadow = Math.hypot(x - half - 4, y - half + 2);
    if (d <= MOON.radius) {
      return shadow > MOON.radius - 1 ? { color: MOON_LIGHT, alpha: 1 } : null;
    }
    const strength = 1 - (d - MOON.radius) / MOON.halo;
    return dithered(x, y, strength * 0.5) ? { color: MOON_LIGHT, alpha: 0.25 } : null;
  });
}

function cloudLayer(cloud: Cloud): Layer {
  const inside = (x: number, y: number) =>
    cloud.puffs.some((p) => Math.hypot(x - p.dx, y - p.dy) <= p.r);
  return pixelLayer(cloud.width, cloud.height, (x, y) => {
    if (inside(x, y + 2)) return { color: CLOUD_TOP, alpha: 1 };
    if (inside(x, y)) return { color: CLOUD_UNDERSIDE, alpha: 1 };
    return null;
  });
}

export function createSkyScene(width: number): SkyScene {
  const sky = document.createElement("canvas");
  sky.width = width;
  sky.height = SKY_HEIGHT;
  const ctx = sky.getContext("2d");
  if (ctx) {
    const image = ctx.createImageData(width, SKY_HEIGHT);
    image.data.set(renderSky(width, SKY_HEIGHT));
    ctx.putImageData(image, 0, 0);
  }
  return {
    width,
    sky,
    sun: sunLayer(),
    moon: moonLayer(),
    stars: generateStars(width),
    clouds: generateClouds(width).map((cloud) => ({ cloud, sprite: cloudLayer(cloud) })),
  };
}

function drawStars(
  ctx: CanvasRenderingContext2D,
  scene: SkyScene,
  offset: number,
  viewHeight: number,
  time: number,
  animate: boolean,
) {
  for (const star of scene.stars) {
    const y = star.y - offset;
    if (y < -1 || y > viewHeight) continue;
    const alpha = starAlpha(star, time, animate);
    if (alpha < 0.02) continue;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = star.color;
    if (star.bright) {
      ctx.fillRect(star.x - 1, y, 3, 1);
      ctx.fillRect(star.x, y - 1, 1, 3);
    } else {
      ctx.fillRect(star.x, y, 1, 1);
    }
  }
  ctx.globalAlpha = 1;
}

/**
 * One frame: the sky slice for `progress` (0 = day top, 1 = night bottom),
 * stars, moon, sun and clouds. `time` is in seconds; ignored when not animating.
 */
export function drawSkyFrame(
  ctx: CanvasRenderingContext2D,
  scene: SkyScene,
  viewHeight: number,
  progress: number,
  time: number,
  animate: boolean,
) {
  const offset = sliceOffset(progress, viewHeight);
  const rows = Math.min(viewHeight, SKY_HEIGHT);
  ctx.drawImage(scene.sky, 0, offset, scene.width, rows, 0, 0, scene.width, rows);

  drawStars(ctx, scene, offset, viewHeight, time, animate);

  const moonHalf = MOON.radius + MOON.halo;
  ctx.drawImage(scene.moon, MOON.edgeInset + MOON.radius - moonHalf, MOON.y - offset - moonHalf);

  const sunHalf = SUN.radius + SUN.glow;
  const sunX = scene.width - SUN.edgeInset - SUN.radius;
  ctx.drawImage(scene.sun, sunX - sunHalf, Math.round(sunY(progress)) - offset - sunHalf);

  const cloudTime = animate ? time : 0;
  for (const { cloud, sprite } of scene.clouds) {
    const x = Math.round(cloudX(cloud, cloudTime, scene.width));
    ctx.drawImage(sprite, x, cloud.y - offset);
  }
}
