/**
 * Pixel-art primitives shared by every canvas on the home page:
 * colours, ordered dithering, value noise and the art-pixel scale.
 * Pure: no DOM, no React.
 */

export type Rgb = readonly [number, number, number];

/** One art pixel. `alpha` defaults to 1. */
export interface Pixel {
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly alpha?: number;
}

/** Screen px per art px (spec §2c): 3 on phones, 4 from tablet up. */
export const ART_PX_PHONE = 3;
export const ART_PX_DESKTOP = 4;
export const DESKTOP_QUERY = "(min-width: 768px)";

/** Art-px width of the 1440-px desktop reference; spec counts are given at this width. */
export const REFERENCE_ART_WIDTH = 1440 / ART_PX_DESKTOP;

/**
 * Scales a count given at the reference width (e.g. "about 235 flowers") to
 * `width`, so phones get the same density instead of a crowd.
 */
export function scaledCount(atReference: number, width: number, min = 1): number {
  return Math.max(min, Math.round((atReference * width) / REFERENCE_ART_WIDTH));
}

export function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
}

export function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/** 4×4 Bayer ordered-dither matrix, values 0–15. */
export const BAYER_4: readonly (readonly number[])[] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Bayer threshold for a pixel, in (0, 1). */
export function bayerThreshold(x: number, y: number): number {
  return (BAYER_4[y & 3][x & 3] + 0.5) / 16;
}

/** Ordered-dither test: true on roughly `strength` (0–1) of the pixels. */
export function dithered(x: number, y: number, strength: number): boolean {
  return bayerThreshold(x, y) < strength;
}

/** Integer lattice hash → [0, 1). */
function latticeValue(ix: number, iy: number, seed: number): number {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Smooth value noise in [0, 1) on a grid of `cellW` × `cellH` art px. */
export function valueNoise(x: number, y: number, cellW: number, cellH: number, seed: number) {
  const gx = x / cellW;
  const gy = y / cellH;
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);
  const tx = smoothstep(gx - ix);
  const ty = smoothstep(gy - iy);
  const a = latticeValue(ix, iy, seed);
  const b = latticeValue(ix + 1, iy, seed);
  const c = latticeValue(ix, iy + 1, seed);
  const d = latticeValue(ix + 1, iy + 1, seed);
  const top = a + (b - a) * tx;
  const bottom = c + (d - c) * tx;
  return top + (bottom - top) * ty;
}

/** Gentle back-and-forth in whole pixels: round(amplitude × sin(time × speed + phase)). */
export function swayOffset(
  time: number,
  speed: number,
  phase: number,
  amplitude: number,
  animate: boolean,
): number {
  if (!animate) return 0;
  // `+ 0` turns -0 into 0 so callers can compare offsets with ===.
  return Math.round(amplitude * Math.sin(time * speed + phase)) + 0;
}
