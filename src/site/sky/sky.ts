/**
 * The noise-warped, dithered day → evening → night sky (spec §3).
 * Pure: no DOM, no React. Coordinates are in art pixels.
 */

export type Rgb = readonly [number, number, number];

export interface SkyStop {
  /** Position in art px on the reference sky (height {@link SKY_HEIGHT}). */
  readonly y: number;
  readonly color: string;
}

/** Reference sky height in art px; the stop table is defined against it. */
export const SKY_HEIGHT = 950;

export const SKY_STOPS: readonly SkyStop[] = [
  { y: 0, color: "#F4FBFF" },
  { y: 110, color: "#BFE6FF" },
  { y: 215, color: "#8CCBF5" },
  { y: 255, color: "#9FC6F0" },
  { y: 290, color: "#BDC3E6" },
  { y: 320, color: "#DDC2D2" },
  { y: 350, color: "#F2C3A6" },
  { y: 380, color: "#F8B57A" },
  { y: 415, color: "#F2945A" },
  { y: 450, color: "#D9776A" },
  { y: 490, color: "#A3637F" },
  { y: 535, color: "#6A5290" },
  { y: 600, color: "#3A3A78" },
  { y: 700, color: "#181A3C" },
  { y: 950, color: "#0A0B1C" },
];

/** 4×4 Bayer ordered-dither matrix, values 0–15. */
export const BAYER_4: readonly (readonly number[])[] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/** Channel quantisation step (spec §3, step 3). */
export const DITHER_STEP = 3;

export function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
}

const STOP_RGB = SKY_STOPS.map((stop) => ({ y: stop.y, rgb: hexToRgb(stop.color) }));

/** Linear blend between the two stops around `y`; clamped outside the table. */
export function interpolateStops(y: number): Rgb {
  const first = STOP_RGB[0];
  const last = STOP_RGB[STOP_RGB.length - 1];
  if (y <= first.y) return first.rgb;
  if (y >= last.y) return last.rgb;

  let i = 1;
  while (STOP_RGB[i].y < y) i++;
  const a = STOP_RGB[i - 1];
  const b = STOP_RGB[i];
  const t = (y - a.y) / (b.y - a.y);
  return [
    a.rgb[0] + (b.rgb[0] - a.rgb[0]) * t,
    a.rgb[1] + (b.rgb[1] - a.rgb[1]) * t,
    a.rgb[2] + (b.rgb[2] - a.rgb[2]) * t,
  ];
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
  const top =
    latticeValue(ix, iy, seed) + (latticeValue(ix + 1, iy, seed) - latticeValue(ix, iy, seed)) * tx;
  const bottom =
    latticeValue(ix, iy + 1, seed) +
    (latticeValue(ix + 1, iy + 1, seed) - latticeValue(ix, iy + 1, seed)) * tx;
  return top + (bottom - top) * ty;
}

/** Vertical lookup offset: 2 octaves of value noise (spec §3, step 1). */
export function skyWarp(x: number, y: number): number {
  return (valueNoise(x, y, 70, 46, 1) - 0.5) * 56 + (valueNoise(x, y, 24, 16, 2) - 0.5) * 8;
}

/** Quantise one channel to steps of 3 with the 4×4 Bayer threshold (spec §3, step 3). */
export function ditherChannel(value: number, x: number, y: number): number {
  const threshold = (BAYER_4[y & 3][x & 3] + 0.5) / 16;
  return Math.min(255, Math.floor(value / DITHER_STEP + threshold) * DITHER_STEP);
}

/**
 * Renders the whole sky as RGBA pixels (ImageData layout, row-major).
 * Heights other than {@link SKY_HEIGHT} stretch the stop table to fit.
 */
export function renderSky(width: number, height: number = SKY_HEIGHT): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const yScale = SKY_HEIGHT / height;
  for (let y = 0; y < height; y++) {
    const skyY = y * yScale;
    for (let x = 0; x < width; x++) {
      const [r, g, b] = interpolateStops(skyY + skyWarp(x, skyY));
      const i = (y * width + x) * 4;
      pixels[i] = ditherChannel(r, x, y);
      pixels[i + 1] = ditherChannel(g, x, y);
      pixels[i + 2] = ditherChannel(b, x, y);
      pixels[i + 3] = 255;
    }
  }
  return pixels;
}

/** 0 = brightest sky, 1 = black, from the un-warped colour at `y`. */
export function skyDarkness(y: number): number {
  const [r, g, b] = interpolateStops(y);
  return 1 - (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}
