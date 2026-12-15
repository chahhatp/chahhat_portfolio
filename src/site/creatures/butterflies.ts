/**
 * Butterfly sprites (spec §9) and look tables (spec §4).
 * Pure: returns art pixels; the overlay packs them into one atlas.
 */
import type { Pixel } from "@/site/art/pixels";

export const BUTTERFLY_BODY = "#2B2D42";

/** `w` = wing, `a` = wing accent, `b` = body, `.` = transparent (spec §9, copied exactly). */
export const BUTTERFLY_SHAPES = {
  A: ["ww.ww", "wabaw", ".wbw.", "..b.."],
  E: [".w.w.", "wawaw", "wwbww", ".wbw.", "..b.."],
  B: ["ww...ww", "waw.waw", "wawbwaw", "wwwbwww", ".wwbww.", "wa.b.aw", "ww...ww"],
  C: ["www...www", "waaw.waaw", "waawbwaaw", "wwwwbwwww", ".wawbwaw.", ".ww.b.ww.", "..w...w.."],
} as const satisfies Record<string, readonly string[]>;

export type ButterflyShape = keyof typeof BUTTERFLY_SHAPES;
export const SHAPE_IDS = Object.keys(BUTTERFLY_SHAPES) as ButterflyShape[];

/** Wing / accent colour pairs (spec §9). */
export const BUTTERFLY_PALETTES = [
  ["#FF6FB5", "#FFD1E8"],
  ["#FFD23F", "#FF8C42"],
  ["#4D9DE0", "#BDE4FF"],
  ["#9B5DE5", "#F15BB5"],
  ["#FF7B25", "#2B2D42"],
  ["#FFFFFF", "#9AD1F5"],
  ["#2EC4B6", "#CBF3F0"],
  ["#E63946", "#FFF1D6"],
  ["#9EF01A", "#38B000"],
  ["#F15BB5", "#FEE440"],
] as const;

/** Art px per sprite pixel: small and large butterflies. */
export const BUTTERFLY_SCALES = [1, 2] as const;
/** Flap frames: wings open, then squashed to {@link NARROW_WIDTH} of their width. */
export const FLAP_FRAMES = 2;
export const NARROW_WIDTH = 0.6;

export interface ButterflyLook {
  readonly shape: number;
  readonly palette: number;
  readonly scale: number;
}

/** Every look × flap frame, in atlas order: see {@link butterflyFrame}. */
export function allButterflyLooks(): ButterflyLook[] {
  return SHAPE_IDS.flatMap((_, shape) =>
    BUTTERFLY_PALETTES.flatMap((_, palette) =>
      BUTTERFLY_SCALES.map((_, scale) => ({ shape, palette, scale })),
    ),
  );
}

/** Atlas index of a look's flap frame (0 = open, 1 = narrow). */
export function butterflyFrame(look: ButterflyLook, frame: number): number {
  const lookIndex =
    (look.shape * BUTTERFLY_PALETTES.length + look.palette) * BUTTERFLY_SCALES.length + look.scale;
  return lookIndex * FLAP_FRAMES + frame;
}

/**
 * Sprite pixels centred on the body column (anchor at the sprite's centre).
 * `narrow` squashes the wings sideways towards the body for the flap frame.
 */
export function butterflyPixels(look: ButterflyLook, narrow: boolean): Pixel[] {
  const rows = BUTTERFLY_SHAPES[SHAPE_IDS[look.shape]];
  const [wing, accent] = BUTTERFLY_PALETTES[look.palette];
  const size = BUTTERFLY_SCALES[look.scale];
  const midX = (rows[0].length - 1) / 2;
  const midY = Math.floor(rows.length / 2);
  const colors: Record<string, string> = { w: wing, a: accent, b: BUTTERFLY_BODY };

  // Later writes win, so wings go first and the body is never covered.
  const cells = new Map<string, Pixel>();
  for (const pass of ["wing", "body"] as const) {
    rows.forEach((row, r) => {
      [...row].forEach((char, c) => {
        if (char === "." || (char === "b") !== (pass === "body")) return;
        const dx = c - midX;
        const x = narrow ? Math.round(dx * NARROW_WIDTH) : dx;
        cells.set(`${x},${r}`, { x, y: r - midY, color: colors[char] });
      });
    });
  }

  return [...cells.values()].flatMap((p) =>
    Array.from({ length: size * size }, (_, i) => ({
      ...p,
      x: p.x * size + (i % size),
      y: p.y * size + Math.floor(i / size),
    })),
  );
}
