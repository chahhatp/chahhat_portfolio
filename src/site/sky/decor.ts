/**
 * Where the sky decorations sit and how they move (spec §3, "Sky decorations").
 * Pure: positions are in art px on the 950-px reference sky.
 */
import { createRng, randomBetween } from "@/lib/rng";
import { clamp01 } from "@/site/art/pixels";
import { SKY_HEIGHT, skyDarkness } from "./sky";

const STAR_COLORS = ["#FFFFFF", "#FFF2B3", "#CFE3FF"] as const;
export const STARS_FROM_Y = 430;

export const SUN = { y: 322, sink: 28, radius: 13, glow: 7, edgeInset: 6 } as const;
export const MOON = { y: 600, radius: 10, halo: 6, edgeInset: 12 } as const;

export interface Star {
  readonly x: number;
  readonly y: number;
  readonly color: (typeof STAR_COLORS)[number];
  /** "+" shaped bright star. */
  readonly bright: boolean;
  /** Twinkling stars dim and brighten; the rest stay steady. */
  readonly twinkles: boolean;
  readonly phase: number;
  readonly speed: number;
}

export interface Puff {
  readonly dx: number;
  readonly dy: number;
  readonly r: number;
}

export interface Cloud {
  readonly x: number;
  readonly y: number;
  /** Drift in art px per second. */
  readonly speed: number;
  readonly puffs: readonly Puff[];
  /** Bounding box of the puffs (puffs are positioned inside it). */
  readonly width: number;
  readonly height: number;
}

/** Stars below {@link STARS_FROM_Y}, denser towards the bottom of the sky. */
export function generateStars(width: number, seed = 11): Star[] {
  const rng = createRng(seed);
  const stars: Star[] = [];
  const target = Math.round(width * 0.9);
  const span = SKY_HEIGHT - STARS_FROM_Y;
  while (stars.length < target) {
    const y = Math.floor(randomBetween(rng, STARS_FROM_Y, SKY_HEIGHT));
    // Accept fewer near the top of the star zone: density rises with depth.
    if (rng() > 0.15 + 0.85 * ((y - STARS_FROM_Y) / span)) continue;
    stars.push({
      x: Math.floor(rng() * width),
      y,
      color: STAR_COLORS[Math.floor(rng() * STAR_COLORS.length)],
      bright: rng() < 0.04,
      twinkles: rng() < 0.45,
      phase: rng() * Math.PI * 2,
      speed: randomBetween(rng, 0.6, 2.2),
    });
  }
  return stars;
}

/**
 * Rows (art pixels) a cloud's top may start on: a band near the top of the sky, so
 * clouds float above the hero name instead of drifting behind it.
 */
export const CLOUD_BAND = { top: 6, bottom: 45 } as const;

/** Small pixel clouds from overlapping circles, in a band above the hero name. */
export function generateClouds(width: number, seed = 5): Cloud[] {
  const rng = createRng(seed);
  const count = Math.max(3, Math.round(width / 70));
  return Array.from({ length: count }, () => {
    const puffCount = 3 + Math.floor(rng() * 3);
    const puffs: Puff[] = [];
    let cursor = 0;
    for (let i = 0; i < puffCount; i++) {
      const r = Math.round(randomBetween(rng, 3, 7));
      puffs.push({ dx: cursor + r, dy: 0, r });
      cursor += Math.round(r * randomBetween(rng, 0.9, 1.4));
    }
    const maxR = Math.max(...puffs.map((p) => p.r));
    const placed = puffs.map((p) => ({ ...p, dy: maxR * 2 - p.r }));
    return {
      x: rng() * width,
      y: Math.round(randomBetween(rng, CLOUD_BAND.top, CLOUD_BAND.bottom)),
      speed: randomBetween(rng, 0.8, 2.4),
      puffs: placed,
      width: Math.max(...placed.map((p) => p.dx + p.r)) + 1,
      height: maxR * 2 + 2,
    };
  });
}

/** Cloud's left edge at `time` seconds, wrapping from the right edge back to the left. */
export function cloudX(cloud: Cloud, time: number, viewWidth: number): number {
  const lane = viewWidth + cloud.width;
  const travelled = (cloud.x + cloud.speed * time) % lane;
  return travelled - cloud.width;
}

/** The sun sinks a little as the page scrolls (0 → 1). */
export function sunY(progress: number): number {
  return SUN.y + clamp01(progress) * SUN.sink;
}

/** Star opacity: invisible in daylight, full in the night sky; twinkle on top. */
export function starAlpha(star: Star, time: number, animate: boolean): number {
  const visible = clamp01((skyDarkness(star.y) - 0.35) / 0.4);
  if (!animate || !star.twinkles) return visible;
  return visible * (0.6 + 0.4 * Math.sin(time * star.speed + star.phase));
}

/** Top row of the visible slice for a scroll progress (0 = day top, 1 = night bottom). */
export function sliceOffset(progress: number, viewHeight: number): number {
  return Math.round(clamp01(progress) * Math.max(0, SKY_HEIGHT - viewHeight));
}
