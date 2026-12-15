/**
 * The floating meadow island at the bottom of the hero (spec §4).
 * Pure: returns art pixels; `MeadowCanvas` pre-renders and animates them.
 * Coordinates are art px inside the meadow band (0 = top of the band).
 */
import { createRng, randomBetween, type Rng } from "@/lib/rng";
import { scaledCount, swayOffset, valueNoise, type Pixel } from "@/site/art/pixels";

/** Band height in art px: air for the flowers, grass, soil and dangling roots. */
export const MEADOW_HEIGHT = 64;
/** First grass row; everything above it is air for the flowers. */
export const GRASS_TOP = 30;

export const GRASS_ROWS = ["#6FD15A", "#6FD15A", "#4FB045", "#4FB045"] as const;
export const BLADE_COLORS = ["#4FB045", "#6FD15A", "#3E9A3A"] as const;
export const SOIL = "#8A5A3B";
export const SOIL_SPECKLE = "#6E4630";
export const STEM = "#3E9A3A";
export const LEAF = "#5BC24A";
export const PETALS = [
  "#FF5FA2",
  "#FFD23F",
  "#FF7B25",
  "#9B5DE5",
  "#FFFFFF",
  "#E63946",
  "#4D9DE0",
  "#FF9EC7",
  "#F15BB5",
] as const;
export const CENTRES = ["#FFE45C", "#FFFFFF", "#7A3B00", "#FFB000"] as const;

/** Flowers at the 1440-px reference width. */
export const FLOWERS_AT_REFERENCE = 235;

const SOIL_TOP = GRASS_TOP + GRASS_ROWS.length;
const SOIL_DEPTH = { min: 9, range: 8 } as const;
const ROOT_LENGTH = { min: 2, max: 9 } as const;

export type HeadType = "daisy" | "tulip" | "bloom";
/** 0 = back (small, dense), 2 = front (tall, big). */
export type Depth = 0 | 1 | 2;

interface DepthStyle {
  /** Share of all flowers in this layer. */
  readonly share: number;
  readonly stem: readonly [min: number, max: number];
  readonly heads: readonly HeadType[];
}

export const DEPTHS: readonly DepthStyle[] = [
  { share: 0.45, stem: [3, 9], heads: ["daisy", "daisy", "tulip"] },
  { share: 0.35, stem: [7, 15], heads: ["daisy", "tulip", "bloom"] },
  { share: 0.2, stem: [12, 24], heads: ["tulip", "bloom", "bloom"] },
];

export interface Flower {
  readonly x: number;
  readonly depth: Depth;
  readonly stemHeight: number;
  readonly head: HeadType;
  readonly petal: string;
  readonly centre: string;
  /** Stem rows (counted from the base) that carry a leaf pixel. */
  readonly leafRows: readonly number[];
  readonly leafSide: -1 | 1;
  readonly phase: number;
  readonly speed: number;
}

const pick = <T>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)];
const intBetween = (rng: Rng, min: number, max: number) =>
  min + Math.floor(rng() * (max - min + 1));

/** Grass, blades, ragged soil, roots and grass bits: everything that never moves. */
export function islandPixels(width: number, seed = 21): Pixel[] {
  const rng = createRng(seed);
  const pixels: Pixel[] = [];

  for (let x = 0; x < width; x++) {
    GRASS_ROWS.forEach((color, row) => pixels.push({ x, y: GRASS_TOP + row, color }));

    if (rng() < 0.75) {
      const color = pick(rng, BLADE_COLORS);
      const height = intBetween(rng, 1, 4);
      for (let h = 1; h <= height; h++) pixels.push({ x, y: GRASS_TOP - h, color });
    }

    // Ragged underside: smooth noise for the overall wave, a little jitter per column.
    const jitter = rng() < 0.3 ? (rng() < 0.5 ? -1 : 1) : 0;
    const depth =
      SOIL_DEPTH.min + Math.round(valueNoise(x, 0, 7, 1, seed) * SOIL_DEPTH.range) + jitter;
    for (let row = 0; row < depth; row++) {
      pixels.push({ x, y: SOIL_TOP + row, color: rng() < 0.14 ? SOIL_SPECKLE : SOIL });
    }

    const bottom = SOIL_TOP + depth;
    if (rng() < 0.16) pixels.push(...rootPixels(rng, x, bottom));
    else if (rng() < 0.07) {
      const length = intBetween(rng, 1, 3);
      for (let i = 0; i < length; i++) pixels.push({ x, y: bottom + i, color: GRASS_ROWS[3] });
    }
  }
  return pixels;
}

/** A root hanging from the soil, wandering sideways now and then. */
function rootPixels(rng: Rng, x: number, top: number): Pixel[] {
  const length = intBetween(rng, ROOT_LENGTH.min, ROOT_LENGTH.max);
  const pixels: Pixel[] = [];
  let rx = x;
  for (let i = 0; i < length; i++) {
    if (i > 0 && rng() < 0.3) rx += rng() < 0.5 ? -1 : 1;
    pixels.push({ x: rx, y: top + i, color: SOIL_SPECKLE });
  }
  return pixels;
}

/** About {@link FLOWERS_AT_REFERENCE} flowers, scaled to `width`, sorted back to front. */
export function generateFlowers(width: number, seed = 8): Flower[] {
  const rng = createRng(seed);
  const total = scaledCount(FLOWERS_AT_REFERENCE, width, 12);
  const flowers: Flower[] = [];

  DEPTHS.forEach((style, depth) => {
    const count = Math.round(total * style.share);
    for (let i = 0; i < count; i++) {
      const stemHeight = intBetween(rng, style.stem[0], style.stem[1]);
      const leafRows: number[] = [];
      for (let row = 2; row < stemHeight - 1; row += intBetween(rng, 3, 6)) {
        if (rng() < 0.5) leafRows.push(row);
      }
      flowers.push({
        x: Math.floor(rng() * width),
        depth: depth as Depth,
        stemHeight,
        head: pick(rng, style.heads),
        petal: pick(rng, PETALS),
        centre: pick(rng, CENTRES),
        leafRows,
        leafSide: rng() < 0.5 ? -1 : 1,
        phase: rng() * Math.PI * 2,
        speed: randomBetween(rng, 0.6, 1.4),
      });
    }
  });
  return flowers;
}

/** Front layers grow from lower down, so they overlap the grass in front. */
const baseY = (flower: Flower) => GRASS_TOP + flower.depth;

/** Stem and leaf pixels (static). */
export function stemPixels(flower: Flower): Pixel[] {
  const base = baseY(flower);
  const pixels: Pixel[] = [];
  for (let row = 0; row < flower.stemHeight; row++) {
    pixels.push({ x: flower.x, y: base - 1 - row, color: STEM });
  }
  for (const row of flower.leafRows) {
    pixels.push({ x: flower.x + flower.leafSide, y: base - 1 - row, color: LEAF });
  }
  return pixels;
}

/** Where the head's bottom-centre pixel sits (the row above the stem's top). */
export function headAnchor(flower: Flower): { x: number; y: number } {
  return { x: flower.x, y: baseY(flower) - flower.stemHeight - 1 };
}

/** Head pixels around its anchor (bottom-centre, y grows downwards). */
export function headPixels(flower: Flower): Pixel[] {
  const petal = (x: number, y: number): Pixel => ({ x, y, color: flower.petal });
  const centre = (x: number, y: number): Pixel => ({ x, y, color: flower.centre });

  switch (flower.head) {
    // Plus-daisy: 4 petals around a centre.
    case "daisy":
      return [petal(0, 0), petal(-1, -1), petal(1, -1), petal(0, -2), centre(0, -1)];
    // Tulip cup: a 3×3 cup plus 2 tips.
    case "tulip": {
      const cup: Pixel[] = [];
      for (let y = -2; y <= 0; y++) for (let x = -1; x <= 1; x++) cup.push(petal(x, y));
      return [...cup, petal(-1, -3), petal(1, -3)];
    }
    // Big round bloom: 5×5 without the corners, plus a centre.
    case "bloom": {
      const bloom: Pixel[] = [];
      for (let y = -4; y <= 0; y++) {
        for (let x = -2; x <= 2; x++) {
          const corner = Math.abs(x) === 2 && (y === 0 || y === -4);
          if (corner) continue;
          bloom.push(x === 0 && y === -2 ? centre(x, y) : petal(x, y));
        }
      }
      return bloom;
    }
  }
}

/** Top of each flower head in art px: where a butterfly can land. */
export function flowerPerches(width: number): { x: number; y: number }[] {
  return generateFlowers(width).map((flower) => {
    const anchor = headAnchor(flower);
    const top = Math.min(...headPixels(flower).map((p) => p.y));
    return { x: anchor.x, y: anchor.y + top - 1 };
  });
}

/** Head offset in art px: −1, 0 or +1 on a slow sine (0 when not animating). */
export function flowerSway(flower: Flower, time: number, animate: boolean): number {
  return swayOffset(time, flower.speed, flower.phase, 1, animate);
}
