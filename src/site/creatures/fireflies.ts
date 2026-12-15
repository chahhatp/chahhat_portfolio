/**
 * Firefly sprite (spec §6) and how bright each creature is for the time of
 * day at its spot on the page (spec §4b). Pure.
 */
import { clamp01, type Pixel } from "@/site/art/pixels";
import { SKY_HEIGHT, skyDarkness } from "@/site/sky/sky";

export const FIREFLY_LIGHT = "#FFF7A8";
export const FIREFLY_GLOW = "#FFE95C";
/** Halo radius in art px around the 2×2 core. */
export const HALO_RADIUS = 4;
/** Halo opacity next to the core; it fades to 0 at the edge. */
export const HALO_ALPHA = 0.45;

/** 2×2 core with a soft radial halo, anchored at the core's top-left pixel. */
export function fireflyPixels(): Pixel[] {
  const pixels: Pixel[] = [];
  const centre = 0.5;
  for (let y = -HALO_RADIUS; y <= HALO_RADIUS + 1; y++) {
    for (let x = -HALO_RADIUS; x <= HALO_RADIUS + 1; x++) {
      const core = (x === 0 || x === 1) && (y === 0 || y === 1);
      if (core) {
        pixels.push({ x, y, color: x === y ? FIREFLY_LIGHT : FIREFLY_GLOW });
        continue;
      }
      const d = Math.hypot(x - centre, y - centre);
      if (d > HALO_RADIUS) continue;
      const alpha = HALO_ALPHA * (1 - d / HALO_RADIUS);
      if (alpha > 0.02) pixels.push({ x, y, color: FIREFLY_GLOW, alpha });
    }
  }
  return pixels;
}

/** How dark the sky is (0–1) at page height `y`, using the same stops as the sky. */
export function darknessAt(y: number, pageHeight: number): number {
  if (pageHeight <= 0) return 0;
  return skyDarkness(clamp01(y / pageHeight) * SKY_HEIGHT);
}

/** Darkness where day ends and where full night begins, for the brightness ramps. */
const DUSK = { from: 0.25, to: 0.7 } as const;

const nightness = (darkness: number) => clamp01((darkness - DUSK.from) / (DUSK.to - DUSK.from));

/** Firefly glow: faint (×0.3) in daylight, stronger at dusk, full at night. */
export function fireflyBrightness(darkness: number): number {
  return 0.3 + 0.7 * nightness(darkness);
}

/** Butterflies dim slightly at night (×0.6), like silhouettes. */
export function butterflyBrightness(darkness: number): number {
  return 1 - 0.4 * nightness(darkness);
}

/**
 * Blink on/off with soft edges: mostly lit, with dark gaps at random
 * moments (each firefly has its own speed and phase).
 */
export function blink(time: number, speed: number, phase: number): number {
  const wave = Math.sin(time * speed + phase) + 0.45 * Math.sin(time * speed * 2.3 + phase * 1.7);
  return clamp01((wave + 0.6) * 1.5);
}
