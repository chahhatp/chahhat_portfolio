/**
 * Falling petals (spec, petals rules after §4b): tiny pixel shapes shed from
 * the meadow while you scroll. Spawn rate follows scroll speed; petals are
 * densest just below the meadow and thin out towards night. Pure: a fixed
 * pool of slots that switch on and off, so nothing is allocated per frame
 * (spec §8).
 */
import { randomBetween, type Rng } from "@/lib/rng";
import type { Pixel } from "@/site/art/pixels";

/** Petal colours (spec, copied exactly). */
export const PETAL_COLORS = ["#FFB3D1", "#FF8FB8", "#FFF0F6", "#FFE08A", "#FF6FB5"] as const;

/**
 * 1–3 px shapes, each with two frames: the petal seen from one side, then
 * turned. Flipping between them reads as a slow tumble.
 */
export const PETAL_SHAPES = [
  [["#"], ["#"]], // dot
  [["##"], ["#", "#"]], // sliver
  [
    ["#.", ".#"],
    [".#", "#."],
  ], // diagonal pair
  [
    ["##", ".#"],
    ["#.", "##"],
  ], // curled
] as const satisfies readonly (readonly [readonly string[], readonly string[]])[];
export const PETAL_FRAMES = 2;

export const PETAL_POOL = { desktop: 120, phone: 60 } as const;

/** Behaviour numbers (not in the spec; chosen to read as gentle drifting). */
const PETAL = {
  /** Fall speed, px/s. */
  fall: [25, 45],
  /** Sideways sway: amplitude (px) and angular speed (rad/s). */
  swayAmp: [3, 6],
  swaySpeed: [1.2, 2.4],
  /** Seconds between flip frames. */
  flipInterval: [0.3, 0.6],
  /** Seconds a petal lives; it fades out over the last {@link FADE_OUT}. */
  life: [6, 10],
} as const;

/** Spawn attempts per px of scroll; at 1000 px/s that's ~40 tries a second. */
const SPAWN_PER_PX = 0.04;
/** Scroll speeds above this (px/s) spawn no more than this does. */
const MAX_SPAWN_SCROLL = 3000;
/** Density at night: a few petals still drift down there. */
export const NIGHT_FLOOR = 0.1;
/** Density on and above the meadow, which petals fall from rather than into. */
export const ABOVE_MEADOW = 0.35;
/** Share of the page height over which density halves-ish below the meadow. */
const FALLOFF = 0.22;
const FADE_OUT = 1;

export interface Petal {
  active: boolean;
  /** Sway centre and current height, page px. */
  x: number;
  y: number;
  vy: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  shape: number;
  color: number;
  frame: number;
  flipInterval: number;
  flipTimer: number;
  age: number;
  life: number;
}

export interface PetalView {
  /** Visible slice of the page, page px. */
  readonly top: number;
  readonly height: number;
  readonly width: number;
  readonly pageHeight: number;
  /** Bottom of the meadow island in page px, or null if it isn't on the page. */
  readonly meadowBottom: number | null;
}

const between = (rng: Rng, [min, max]: readonly [number, number]) => randomBetween(rng, min, max);

export function createPetalPool(size: number): Petal[] {
  return Array.from({ length: size }, () => ({
    active: false,
    x: 0,
    y: 0,
    vy: 0,
    swayAmp: 0,
    swaySpeed: 0,
    swayPhase: 0,
    shape: 0,
    color: 0,
    frame: 0,
    flipInterval: 1,
    flipTimer: 0,
    age: 0,
    life: 1,
  }));
}

/** Petal sprites in atlas order: see {@link petalFrame}. */
export function allPetalSprites(): Pixel[][] {
  return PETAL_SHAPES.flatMap((frames) =>
    PETAL_COLORS.flatMap((color) =>
      frames.map((rows) =>
        rows.flatMap((row, y) =>
          [...row].flatMap((char, x): Pixel[] => (char === "#" ? [{ x, y, color }] : [])),
        ),
      ),
    ),
  );
}

export function petalFrame(p: Pick<Petal, "shape" | "color" | "frame">): number {
  return (p.shape * PETAL_COLORS.length + p.color) * PETAL_FRAMES + p.frame;
}

/** Relative spawn chance 0–1 at page `y`: peaks just below the meadow, never below the night floor. */
export function spawnDensity(y: number, meadowBottom: number | null, pageHeight: number): number {
  const start = meadowBottom ?? 0;
  if (y < start) return ABOVE_MEADOW;
  const span = Math.max(1, pageHeight * FALLOFF);
  return NIGHT_FLOOR + (1 - NIGHT_FLOOR) * Math.exp(-(y - start) / span);
}

/** Spawn attempts this frame: zero at rest, more the faster you scroll (randomly rounded). */
export function spawnAttempts(scrollVelocity: number, dt: number, rng: Rng): number {
  const speed = Math.min(Math.abs(scrollVelocity), MAX_SPAWN_SCROLL);
  const expected = speed * SPAWN_PER_PX * dt;
  return Math.floor(expected + rng());
}

function wake(p: Petal, x: number, y: number, rng: Rng) {
  p.active = true;
  p.x = x;
  p.y = y;
  p.vy = between(rng, PETAL.fall);
  p.swayAmp = between(rng, PETAL.swayAmp);
  p.swaySpeed = between(rng, PETAL.swaySpeed);
  p.swayPhase = rng() * Math.PI * 2;
  p.shape = Math.floor(rng() * PETAL_SHAPES.length);
  p.color = Math.floor(rng() * PETAL_COLORS.length);
  p.frame = Math.floor(rng() * PETAL_FRAMES);
  p.flipInterval = between(rng, PETAL.flipInterval);
  p.flipTimer = rng() * p.flipInterval;
  p.age = 0;
  p.life = between(rng, PETAL.life);
}

/**
 * Tries `attempts` spawns at random spots in the view, each kept with the
 * density at its height. Uses free slots only; a full pool spawns nothing.
 * Returns how many petals woke up.
 */
export function spawnPetals(pool: Petal[], attempts: number, view: PetalView, rng: Rng): number {
  let spawned = 0;
  let slot = 0;
  for (let i = 0; i < attempts; i++) {
    const y = view.top + rng() * view.height;
    const x = rng() * view.width;
    if (y < 0 || y > view.pageHeight) continue;
    if (rng() >= spawnDensity(y, view.meadowBottom, view.pageHeight)) continue;
    while (slot < pool.length && pool[slot].active) slot++;
    if (slot === pool.length) break;
    wake(pool[slot], x, y, rng);
    spawned++;
  }
  return spawned;
}

/** Falls, sways and flips every live petal; retires the old and the far off screen. */
export function stepPetals(pool: Petal[], dt: number, view: PetalView) {
  const top = view.top - view.height;
  const bottom = view.top + view.height * 2;
  for (const p of pool) {
    if (!p.active) continue;
    p.age += dt;
    p.y += p.vy * dt;
    p.flipTimer -= dt;
    while (p.flipTimer <= 0) {
      p.frame = (p.frame + 1) % PETAL_FRAMES;
      p.flipTimer += p.flipInterval;
    }
    if (p.age >= p.life || p.y < top || p.y > bottom || p.y > view.pageHeight) p.active = false;
  }
}

/** Switches every petal off (reduced motion, recruiter mode). */
export function clearPetals(pool: Petal[]) {
  for (const p of pool) p.active = false;
}

/** Drawn x in page px: the sway centre plus a gentle sine. */
export function petalX(p: Petal): number {
  return p.x + Math.sin(p.age * p.swaySpeed + p.swayPhase) * p.swayAmp;
}

/** Opacity 0–1: full, then fading out over the last second of life. */
export function petalAlpha(p: Petal): number {
  return Math.min(1, Math.max(0, (p.life - p.age) / FADE_OUT));
}
