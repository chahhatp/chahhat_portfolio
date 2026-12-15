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
import { paintedLayer, rgbaLayer, type Layer } from "@/site/art/layers";
import { dithered } from "@/site/art/pixels";
import { SKY_HEIGHT, renderSky } from "./sky";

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

function sunLayer(): Layer {
  const half = SUN.radius + SUN.glow;
  return paintedLayer(half * 2 + 1, half * 2 + 1, (x, y) => {
    const d = Math.hypot(x - half, y - half);
    if (d <= SUN.radius - 1) return { color: SUN_DISC, alpha: 1 };
    if (d <= SUN.radius) return { color: SUN_RIM, alpha: 1 };
    const strength = 1 - (d - SUN.radius) / SUN.glow;
    return dithered(x, y, strength * 0.8) ? { color: SUN_GLOW, alpha: 0.85 } : null;
  });
}

function moonLayer(): Layer {
  const half = MOON.radius + MOON.halo;
  return paintedLayer(half * 2 + 1, half * 2 + 1, (x, y) => {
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
  return paintedLayer(cloud.width, cloud.height, (x, y) => {
    if (inside(x, y + 2)) return { color: CLOUD_TOP, alpha: 1 };
    if (inside(x, y)) return { color: CLOUD_UNDERSIDE, alpha: 1 };
    return null;
  });
}

export function createSkyScene(width: number): SkyScene {
  return {
    width,
    sky: rgbaLayer(width, SKY_HEIGHT, renderSky(width, SKY_HEIGHT)),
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
