/**
 * Roaming firefly (spec "Firefly creature"): a 5×3 bug whose tail glows and
 * blinks, plus how visible creatures are for the time of day at their spot
 * on the page (spec §4b). Pure.
 */
import { randomBetween, type Rng } from "@/lib/rng";
import { clamp01, type Pixel } from "@/site/art/pixels";
import { SKY_HEIGHT, skyDarkness } from "@/site/sky/sky";

export const FIREFLY_COLORS = {
  tail: "#FFF27A",
  /** Tail between blinks. */
  tailDim: "#AA9846",
  body: "#3A3846",
  head: "#282834",
  wing: "#D6ECFF",
} as const;
export const WING_ALPHA = 0.65;

/** Facing right; `Y` tail, `d` body, `k` head, `W` wing (spec, copied exactly). */
export const FIREFLY_FRAMES = [
  ["..WW.", "YYddk", "YY..."], // wings up
  [".....", "YYddk", "YYWW."], // wings down
] as const;
/** Seconds between wing frames (~80 ms). */
export const FLAP_INTERVAL = [0.07, 0.09] as const;

/** Tail glow: radial halo under the sprite, centred on the 2×2 tail. */
export const HALO = { radius: 4.5, color: "#FFE95C", alpha: 0.6 } as const;

/** Tail switches to the dim colour below this glow level. */
export const LIT_THRESHOLD = 0.2;

/** The tail's top-left pixel in the facing-right map; sprites are anchored on it. */
const TAIL = { col: 0, row: 1 } as const;

export interface FireflyState {
  /** 0 = wings up, 1 = wings down. */
  readonly frame: number;
  readonly lit: boolean;
  /** Flying left. */
  readonly mirrored: boolean;
}

/** Every state, in atlas order: see {@link fireflyFrame}. */
export function allFireflyStates(): FireflyState[] {
  return [0, 1].flatMap((frame) =>
    [false, true].flatMap((lit) => [false, true].map((mirrored) => ({ frame, lit, mirrored }))),
  );
}

/** Atlas index of a state. The halo comes after all states: {@link HALO_FRAME}. */
export function fireflyFrame({ frame, lit, mirrored }: FireflyState): number {
  return (frame * 2 + Number(lit)) * 2 + Number(mirrored);
}
export const HALO_FRAME = 8;

/**
 * Sprite pixels anchored on the tail's top-left pixel, so the tail (and its
 * halo) stays put whichever way the bug faces.
 */
export function fireflyPixels({ frame, lit, mirrored }: FireflyState): Pixel[] {
  const colors: Record<string, string> = {
    Y: lit ? FIREFLY_COLORS.tail : FIREFLY_COLORS.tailDim,
    d: FIREFLY_COLORS.body,
    k: FIREFLY_COLORS.head,
    W: FIREFLY_COLORS.wing,
  };
  return FIREFLY_FRAMES[frame].flatMap((row, r) =>
    [...row].flatMap((char, c): Pixel[] => {
      if (char === ".") return [];
      const dx = c - TAIL.col;
      return [
        {
          // Mirroring flips around the 2-px tail, keeping it on x = 0…1.
          x: mirrored ? 1 - dx : dx,
          y: r - TAIL.row,
          color: colors[char],
          alpha: char === "W" ? WING_ALPHA : undefined,
        },
      ];
    }),
  );
}

/** Soft radial glow around the tail (same anchor as the sprite), alpha 0.6 → 0. */
export function haloPixels(): Pixel[] {
  const pixels: Pixel[] = [];
  const reach = Math.ceil(HALO.radius);
  const centre = 0.5; // middle of the 2×2 tail
  for (let y = -reach; y <= reach + 1; y++) {
    for (let x = -reach; x <= reach + 1; x++) {
      const d = Math.hypot(x - centre, y - centre);
      const alpha = HALO.alpha * (1 - d / HALO.radius);
      if (alpha > 0.01) pixels.push({ x, y, color: HALO.color, alpha });
    }
  }
  return pixels;
}

/* ------------------------------------------------------------------ blink */

export type BlinkPhase = "rise" | "hold" | "fade" | "gap" | "dark";

/** One firefly's blink cycle. Mutated in place by {@link advanceBlink}. */
export interface Blink {
  phase: BlinkPhase;
  elapsed: number;
  duration: number;
  /** In the second flash of a double blink. */
  second: boolean;
}

/** Cycle timing in seconds (spec): glow up → hold → fade → dark. */
export const BLINK = {
  rise: 0.25,
  hold: [0.3, 0.7],
  fade: 0.4,
  dark: [1, 3],
  /** Short dark gap before the second flash of a double blink. */
  gap: 0.18,
  doubleChance: 0.25,
} as const;

const between = (rng: Rng, [min, max]: readonly [number, number]) => randomBetween(rng, min, max);

/** A cycle starting at a random point in the dark, so fireflies never blink in sync. */
export function createBlink(rng: Rng): Blink {
  return { phase: "dark", elapsed: 0, duration: rng() * BLINK.dark[1], second: false };
}

function enter(blink: Blink, phase: BlinkPhase, duration: number) {
  blink.elapsed -= blink.duration;
  blink.phase = phase;
  blink.duration = duration;
}

/** Moves the cycle on by `dt` seconds, through as many phases as that covers. */
export function advanceBlink(blink: Blink, dt: number, rng: Rng) {
  blink.elapsed += dt;
  while (blink.elapsed >= blink.duration) {
    switch (blink.phase) {
      case "dark":
      case "gap":
        enter(blink, "rise", BLINK.rise);
        break;
      case "rise":
        enter(blink, "hold", between(rng, BLINK.hold));
        break;
      case "hold":
        enter(blink, "fade", BLINK.fade);
        break;
      case "fade":
        if (!blink.second && rng() < BLINK.doubleChance) {
          blink.second = true;
          enter(blink, "gap", BLINK.gap);
        } else {
          blink.second = false;
          enter(blink, "dark", between(rng, BLINK.dark));
        }
        break;
    }
  }
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Glow level 0–1 for the current point in the cycle. */
export function blinkGlow(blink: Blink): number {
  const t = clamp01(blink.elapsed / blink.duration);
  switch (blink.phase) {
    case "rise":
      return smoothstep(t);
    case "hold":
      return 1;
    case "fade":
      return 1 - smoothstep(t);
    default:
      return 0;
  }
}

/* ------------------------------------------------------------ time of day */

/** How dark the sky is (0–1) at page height `y`, using the same stops as the sky. */
export function darknessAt(y: number, pageHeight: number): number {
  if (pageHeight <= 0) return 0;
  return skyDarkness(clamp01(y / pageHeight) * SKY_HEIGHT);
}

/** Darkness of the day-blue sky: below this it is full daylight. */
const DAYLIGHT = 0.25;
/** Coral sunset: fireflies are at full strength from dusk on. */
const DUSK = 0.45;
/** Deep blue: butterflies are fully dimmed by night. */
const NIGHT = 0.7;

/** 0 in daylight → 1 once the sky is at least `full` dark. */
const ramp = (darkness: number, full: number) => clamp01((darkness - DAYLIGHT) / (full - DAYLIGHT));

/** Firefly glow multiplier: ×0.3 in daylight, full from dusk. */
export function fireflyGlowFactor(darkness: number): number {
  return 0.3 + 0.7 * ramp(darkness, DUSK);
}

/** Firefly body opacity: 0.5 in daylight, 1 from dusk. */
export function fireflyBodyAlpha(darkness: number): number {
  return 0.5 + 0.5 * ramp(darkness, DUSK);
}

/** Butterflies dim slightly at night (×0.6), like silhouettes. */
export function butterflyBrightness(darkness: number): number {
  return 1 - 0.4 * ramp(darkness, NIGHT);
}
