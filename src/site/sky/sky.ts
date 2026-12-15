/**
 * The noise-warped, dithered day → evening → night sky (spec §3).
 * Pure: no DOM, no React. Coordinates are in art pixels.
 */
import { bayerThreshold, hexToRgb, valueNoise, type Rgb } from "@/site/art/pixels";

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

/** Channel quantisation step (spec §3, step 3). */
export const DITHER_STEP = 3;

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

/** Vertical lookup offset: 2 octaves of value noise (spec §3, step 1). */
export function skyWarp(x: number, y: number): number {
  return (valueNoise(x, y, 70, 46, 1) - 0.5) * 56 + (valueNoise(x, y, 24, 16, 2) - 0.5) * 8;
}

/** Quantise one channel to steps of 3 with the 4×4 Bayer threshold (spec §3, step 3). */
export function ditherChannel(value: number, x: number, y: number): number {
  return Math.min(255, Math.floor(value / DITHER_STEP + bayerThreshold(x, y)) * DITHER_STEP);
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
