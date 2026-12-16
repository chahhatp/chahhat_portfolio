/**
 * Keep It Shirty tokens (spec §10, ecommerce-brand). index.css holds the same
 * values as CSS variables; these copies feed the SVG art and the tests.
 */
export const PHI = (1 + Math.sqrt(5)) / 2;
/** 360° / φ², the step between the three brand hues. */
export const GOLDEN_ANGLE = 137.5;

export const PALETTE = {
  heartPink: "#E0007A",
  forest: "#0E3A29",
  tangerine: "#FF6214",
  cream: "#FFF3ED",
  pinkInk: "#B00060",
  white: "#FFFFFF",
} as const;

/** φ tints of heart pink, darkest first. */
export const PINK_TINTS = ["#E0007A", "#F25BAD", "#F79ACD", "#FAC1E0", "#FCD8EC"] as const;

/** Hues as given in spec §10; the colour wheel places its dots at these angles. */
export const HUES = { heartPink: 327, tangerine: 19.8, forest: 157.3 } as const;

/** Area shares: each is the one before divided by φ (61.8 / 23.6 / 14.6 → 9 + 5.6). */
export const AREA_SPLIT = { cream: 61.8, pink: 23.6, forest: 9, tangerine: 5.6 } as const;

export const TYPE_SCALE = [110, 68, 42, 26, 16] as const;
export const SPACING = [8, 13, 21, 34, 55, 89] as const;

export type ShirtColour =
  "heartPink" | "blush" | "forest" | "tangerine" | "cottonWhite" | "pinkStripe";

/** Fill, outline and stripe colour of each shirt in the range. */
export const SHIRT_COLOURS: Record<ShirtColour, { fill: string; line: string; stripe?: string }> = {
  heartPink: { fill: PALETTE.heartPink, line: PALETTE.forest },
  blush: { fill: "#F9C6DD", line: PALETTE.forest },
  forest: { fill: PALETTE.forest, line: "#06190F" },
  tangerine: { fill: PALETTE.tangerine, line: PALETTE.forest },
  cottonWhite: { fill: PALETTE.white, line: PALETTE.forest },
  pinkStripe: { fill: PALETTE.white, line: PALETTE.forest, stripe: PALETTE.heartPink },
};

export const SHIRT_ORDER: readonly ShirtColour[] = [
  "heartPink",
  "blush",
  "forest",
  "tangerine",
  "cottonWhite",
  "pinkStripe",
];
