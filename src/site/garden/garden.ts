/**
 * The night garden at the bottom of the page (spec §6): ground, thin
 * swaying plants and mushrooms, some with a pulsing glow.
 * Pure: returns art pixels; `GardenCanvas` pre-renders and animates them.
 * Coordinates are art px inside the garden band (0 = top of the band).
 */
import { createRng, randomBetween, type Rng } from "@/lib/rng";
import { dithered, scaledCount, swayOffset, valueNoise, type Pixel } from "@/site/art/pixels";

/** Band height in art px: room for the tallest plant plus the ground. */
export const GARDEN_HEIGHT = 112;
/** First ground row; 20 rows of ground, like y ≈ 930 on the 950-px reference page. */
export const GROUND_TOP = 92;

export const GROUND = "#14241A";
export const GROUND_TEXTURE = "#1E3524";
export const PLANT_COLORS = ["#2E5E3A", "#3F7A4A", "#24503A", "#4C8B55"] as const;
export const MUSHROOM_STEM = "#E9DCC4";

export const PLANTS_AT_REFERENCE = 170;
export const MUSHROOMS_AT_REFERENCE = 10;
export const PLANT_HEIGHT = { min: 8, max: 90 } as const;
/** Largest tip offset of the tallest plants, in art px. */
export const MAX_PLANT_SWAY = 3;
/** Pre-rendered glow strengths the pulse steps through. */
export const HALO_LEVELS = 4;

export const MUSHROOM_KINDS = {
  red: { cap: "#D7263D", dots: "#FFFFFF", glows: false },
  orange: { cap: "#F08A4B", dots: "#FFE0B8", glows: false },
  teal: { cap: "#4FF0D0", dots: null, glows: true },
  violet: { cap: "#9B8CFF", dots: null, glows: true },
} as const;
export type MushroomKind = keyof typeof MUSHROOM_KINDS;

/** Cycled along the row so 2 in 5 mushrooms glow and the colours mix. */
const KIND_ORDER: readonly MushroomKind[] = ["red", "teal", "orange", "violet", "red"];

const MUSHROOM_SIZES = [
  { capW: 3, capH: 2, stemH: 2, stemW: 1 },
  { capW: 5, capH: 3, stemH: 3, stemW: 1 },
  { capW: 7, capH: 4, stemH: 5, stemW: 3 },
  { capW: 9, capH: 5, stemH: 7, stemW: 3 },
] as const;

export interface Plant {
  readonly x: number;
  readonly height: number;
  /** Resting lean of the tip in art px (the stem curves towards it). */
  readonly bend: number;
  /** Largest tip offset while swaying: taller plants sway further. */
  readonly sway: number;
  readonly color: (typeof PLANT_COLORS)[number];
  /** Stem rows (from the base) with a leaf pixel; sides alternate. */
  readonly leafRows: readonly number[];
  readonly phase: number;
  readonly speed: number;
}

export interface Mushroom {
  readonly x: number;
  readonly size: number;
  readonly kind: MushroomKind;
  readonly dotSeed: number;
  readonly phase: number;
  readonly speed: number;
}

const intBetween = (rng: Rng, min: number, max: number) =>
  min + Math.floor(rng() * (max - min + 1));

/** Ground with an organic, dithered texture. */
export function groundPixels(width: number, seed = 31): Pixel[] {
  const pixels: Pixel[] = [];
  for (let y = GROUND_TOP; y < GARDEN_HEIGHT; y++) {
    for (let x = 0; x < width; x++) {
      const textured = dithered(x, y, valueNoise(x, y, 9, 5, seed) * 0.7);
      pixels.push({ x, y, color: textured ? GROUND_TEXTURE : GROUND });
    }
  }
  return pixels;
}

/** About {@link PLANTS_AT_REFERENCE} plants scaled to `width`, tallest first (drawn behind). */
export function generatePlants(width: number, seed = 17): Plant[] {
  const rng = createRng(seed);
  const count = scaledCount(PLANTS_AT_REFERENCE, width, 20);
  const span = PLANT_HEIGHT.max - PLANT_HEIGHT.min;
  const plants = Array.from({ length: count }, (): Plant => {
    const height = PLANT_HEIGHT.min + Math.round(rng() ** 1.2 * span);
    const leafRows: number[] = [];
    for (let row = 3; row < height - 2; row += intBetween(rng, 4, 6)) leafRows.push(row);
    return {
      x: Math.floor(rng() * width),
      height,
      bend: Math.round(randomBetween(rng, -1, 1) * Math.min(4, height / 12)),
      sway: 1 + Math.round(((MAX_PLANT_SWAY - 1) * (height - PLANT_HEIGHT.min)) / span),
      color: PLANT_COLORS[Math.floor(rng() * PLANT_COLORS.length)],
      leafRows,
      phase: rng() * Math.PI * 2,
      speed: randomBetween(rng, 0.35, 0.8),
    };
  });
  return plants.sort((a, b) => b.height - a.height);
}

/**
 * Plant pixels with the tip shifted by `shift` px, around an anchor at the
 * stem's base (the ground row below it). The curve grows with height², so
 * the base stays planted and the tip moves most.
 */
export function plantPixels(plant: Plant, shift: number): Pixel[] {
  const { color, height } = plant;
  const pixels: Pixel[] = [];
  const offsets: number[] = [];
  let previous = 0;
  for (let row = 0; row < height; row++) {
    const t = (row + 1) / height;
    const dx = Math.round((plant.bend + shift) * t * t);
    const y = -1 - row;
    // Fill sideways gaps so the 1-px stem never breaks.
    const step = Math.sign(dx - previous);
    for (let gx = previous + step; step !== 0 && gx !== dx; gx += step) {
      pixels.push({ x: gx, y, color });
    }
    pixels.push({ x: dx, y, color });
    offsets.push(dx);
    previous = dx;
  }
  plant.leafRows.forEach((row, i) => {
    pixels.push({ x: offsets[row] + (i % 2 === 0 ? -1 : 1), y: -1 - row, color });
  });
  return pixels;
}

/** Current tip offset in art px (0 when not animating). */
export function plantSway(plant: Plant, time: number, animate: boolean): number {
  return swayOffset(time, plant.speed, plant.phase, plant.sway, animate);
}

/** About {@link MUSHROOMS_AT_REFERENCE} mushrooms spread along the ground, mixed colours. */
export function generateMushrooms(width: number, seed = 13): Mushroom[] {
  const rng = createRng(seed);
  const count = scaledCount(MUSHROOMS_AT_REFERENCE, width, 5);
  const slot = width / count;
  const firstKind = Math.floor(rng() * KIND_ORDER.length);
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round((i + randomBetween(rng, 0.2, 0.8)) * slot),
    size: Math.floor(rng() * MUSHROOM_SIZES.length),
    kind: KIND_ORDER[(firstKind + i) % KIND_ORDER.length],
    dotSeed: Math.floor(rng() * 2 ** 31),
    phase: rng() * Math.PI * 2,
    speed: randomBetween(rng, 0.6, 1.2),
  }));
}

/** Cap half-width per row, top row first: a dome that widens downwards. */
function capRows(size: number): number[] {
  const { capW, capH } = MUSHROOM_SIZES[size];
  const half = (capW - 1) / 2;
  return Array.from({ length: capH }, (_, r) =>
    r === 0 ? Math.max(0, half - 1) : Math.ceil(half * Math.sqrt((r + 1) / capH)),
  );
}

/** Centre of the cap relative to the mushroom's anchor (ground level, stem centre). */
export function capCentre(mushroom: Mushroom): { x: number; y: number } {
  const { capH, stemH } = MUSHROOM_SIZES[mushroom.size];
  return { x: 0, y: -stemH - (capH + 1) / 2 };
}

/** Stem, cap and dots around an anchor at the stem's base. */
export function mushroomPixels(mushroom: Mushroom): Pixel[] {
  const { capH, stemH, stemW } = MUSHROOM_SIZES[mushroom.size];
  const { cap, dots } = MUSHROOM_KINDS[mushroom.kind];
  const pixels: Pixel[] = [];
  const stemHalf = (stemW - 1) / 2;
  for (let y = -stemH; y < 0; y++) {
    for (let x = -stemHalf; x <= stemHalf; x++) pixels.push({ x, y, color: MUSHROOM_STEM });
  }

  if (!dots) return pixels.concat(capPixels(mushroom, () => cap));

  // Spots on the cap's inner pixels (not its rim or bottom row).
  const rng = createRng(mushroom.dotSeed);
  const spotted = capPixels(mushroom, (x, r, half) =>
    r < capH - 1 && Math.abs(x) < half && rng() < 0.3 ? dots : cap,
  );
  // Every spotted cap gets at least one dot: tiny caps have no inner pixels, so use the top one.
  if (!spotted.some((p) => p.color === dots)) spotted[0] = { ...spotted[0], color: dots };
  return pixels.concat(spotted);
}

/** Cap pixels, top row first; `colorAt` picks each pixel's colour from its column, row and row half-width. */
function capPixels(
  mushroom: Mushroom,
  colorAt: (x: number, row: number, half: number) => string,
): Pixel[] {
  const { capH, stemH } = MUSHROOM_SIZES[mushroom.size];
  const capTop = -stemH - capH;
  return capRows(mushroom.size).flatMap((half, r) =>
    Array.from({ length: 2 * half + 1 }, (_, i) => {
      const x = i - half;
      return { x, y: capTop + r, color: colorAt(x, r, half) };
    }),
  );
}

/**
 * Dithered glow around a glowing cap at strength `level` (0 … HALO_LEVELS − 1),
 * relative to the same anchor as {@link mushroomPixels}. Empty for plain caps.
 */
export function haloPixels(mushroom: Mushroom, level: number): Pixel[] {
  const { cap, glows } = MUSHROOM_KINDS[mushroom.kind];
  if (!glows) return [];
  const { capW } = MUSHROOM_SIZES[mushroom.size];
  const centre = capCentre(mushroom);
  const inner = (capW - 1) / 2;
  const radius = inner + 4 + mushroom.size;
  const strength = 0.35 + (0.5 * level) / (HALO_LEVELS - 1);
  const pixels: Pixel[] = [];
  const reach = Math.ceil(radius);
  for (let y = -reach; y <= reach; y++) {
    for (let x = -reach; x <= reach; x++) {
      const d = Math.hypot(x, y);
      if (d > radius) continue;
      const falloff = 1 - Math.max(0, d - inner) / (radius - inner);
      const px = x + centre.x;
      const py = Math.round(y + centre.y);
      if (dithered(px, py, falloff * strength))
        pixels.push({ x: px, y: py, color: cap, alpha: 0.55 });
    }
  }
  return pixels;
}

/** Which pre-rendered glow strength to show: a slow pulse (middle level when not animating). */
export function haloLevel(mushroom: Mushroom, time: number, animate: boolean): number {
  const pulse = animate ? 0.5 + 0.5 * Math.sin(time * mushroom.speed + mushroom.phase) : 0.5;
  return Math.round(pulse * (HALO_LEVELS - 1));
}
