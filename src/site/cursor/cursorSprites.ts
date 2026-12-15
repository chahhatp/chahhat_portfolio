/**
 * Builds every cursor frame from the §9 maps: derived frames (tap, peck,
 * glow), option B tints, the 1 px white outline and the firefly halo. Pure.
 *
 * Coordinates: each finished sprite has its outline's top-left corner at
 * (0, 0), and that corner is the click point (hotspot) for every cursor.
 * Only a halo may reach into negative coordinates.
 */
import type { Sprite } from "@/site/art/atlas";
import { hexToRgb, type Pixel } from "@/site/art/pixels";
import {
  BIRD,
  DART_FROG,
  FIREFLY_CURSOR,
  FIREFLY_GLOW,
  FROG_HAND,
  FROG_INK,
  NIGHT_SPOT,
  PECK_LAST_ROW,
  SUNSET_RIM,
  TAP_HAND_LAST_ROW,
  type SpriteMap,
} from "./cursorMaps";
import type { CursorPhase } from "./cursorPhase";

/** "classic": frog → bird → firefly. "frog": option B, one frog that changes. */
export type CursorStyle = "classic" | "frog";

export interface CursorFrames {
  readonly idle: Sprite;
  /** Played in a loop while over a link or button. */
  readonly hover: readonly Sprite[];
}

export const OUTLINE = { color: "#FFFFFF", alpha: 0.9 } as const;
export const FIREFLY_HALO = { radius: 3.5, alpha: 0.6 } as const;
export const FIREFLY_HOVER_HALO = { radius: 5, alpha: 0.85 } as const;
const SPOT_GLOW = { radius: 1.5, mix: 0.35 } as const;
/** Seconds per hover frame (tap, peck). */
export const HOVER_FRAME_SECONDS = 0.18;

/** One art pixel in map coordinates, with the map character that made it. */
interface Cell extends Pixel {
  readonly char: string;
}

const key = (x: number, y: number) => `${x},${y}`;

function parseMap({ rows, palette }: SpriteMap): Cell[] {
  return rows.flatMap((row, y) =>
    [...row].flatMap((char, x) => (char === "." ? [] : [{ x, y, char, color: palette[char] }])),
  );
}

/** Moves rows 0…`lastRow` by (dx, dy), dropping `hide` chars; moved cells win overlaps. */
function shiftRows(cells: readonly Cell[], lastRow: number, dx: number, dy: number, hide = "") {
  const out = new Map<string, Cell>();
  for (const c of cells) if (c.y > lastRow) out.set(key(c.x, c.y), c);
  for (const c of cells) {
    if (c.y > lastRow || hide.includes(c.char)) continue;
    out.set(key(c.x + dx, c.y + dy), { ...c, x: c.x + dx, y: c.y + dy });
  }
  return [...out.values()];
}

/** Ink pixels with nothing to their right turn sunset orange (option B, evening). */
function sunsetRim(cells: readonly Cell[]): Cell[] {
  const filled = new Set(cells.map((c) => key(c.x, c.y)));
  return cells.map((c) =>
    c.char === "k" && !filled.has(key(c.x + 1, c.y)) ? { ...c, color: SUNSET_RIM } : c,
  );
}

export function mixHex(from: string, to: string, t: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const hex = a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0"));
  return `#${hex.join("").toUpperCase()}`;
}

/** Spots turn glowing blue and tint the ink around them (option B, night). */
function glowingSpots(cells: readonly Cell[]): Cell[] {
  const spots = cells.filter((c) => c.char === "B");
  const glow = mixHex(FROG_INK, NIGHT_SPOT, SPOT_GLOW.mix);
  return cells.map((c) => {
    if (c.char === "B") return { ...c, color: NIGHT_SPOT };
    const near = spots.some((s) => Math.hypot(s.x - c.x, s.y - c.y) <= SPOT_GLOW.radius);
    return c.char === "k" && near ? { ...c, color: glow } : c;
  });
}

/** White pixels on the 4 sides of the shape that are empty. */
export function outlinePixels(body: readonly Pixel[]): Pixel[] {
  const filled = new Set(body.map((p) => key(p.x, p.y)));
  const out = new Map<string, Pixel>();
  for (const p of body) {
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const k = key(p.x + dx, p.y + dy);
      if (!filled.has(k)) out.set(k, { x: p.x + dx, y: p.y + dy, ...OUTLINE });
    }
  }
  return [...out.values()];
}

/** Radial glow around `sources`, fading from `alpha` to 0 at `radius` art px. */
export function haloPixels(sources: readonly Pixel[], radius: number, alpha: number): Pixel[] {
  const reach = Math.ceil(radius);
  const xs = sources.map((p) => p.x);
  const ys = sources.map((p) => p.y);
  const pixels: Pixel[] = [];
  for (let y = Math.min(...ys) - reach; y <= Math.max(...ys) + reach; y++) {
    for (let x = Math.min(...xs) - reach; x <= Math.max(...xs) + reach; x++) {
      const d = Math.min(...sources.map((p) => Math.hypot(p.x - x, p.y - y)));
      const a = alpha * (1 - d / radius);
      if (a > 0.01) pixels.push({ x, y, color: FIREFLY_GLOW, alpha: a });
    }
  }
  return pixels;
}

/**
 * Halo, outline, then the sprite on top (later pixels win), moved so the
 * outline's top-left corner is (0, 0). Only body pixels count for that corner.
 */
function finish(cells: readonly Cell[], halo: readonly Pixel[] = []): Sprite {
  const body: Pixel[] = cells.map(({ x, y, color }) => ({ x, y, color }));
  const merged = new Map<string, Pixel>();
  for (const p of [...halo, ...outlinePixels(body), ...body]) merged.set(key(p.x, p.y), p);
  return [...merged.values()].map((p) => ({ ...p, x: p.x + 1, y: p.y + 1 }));
}

function firefly(halo: { radius: number; alpha: number }): Sprite {
  const cells = parseMap(FIREFLY_CURSOR);
  const glow = cells.filter((c) => c.char === "Y");
  return finish(cells, haloPixels(glow, halo.radius, halo.alpha));
}

function tapFrames(tint: (cells: readonly Cell[]) => Cell[]): Sprite[] {
  const hand = parseMap(FROG_HAND);
  return [
    finish(tint(hand)),
    finish(tint(shiftRows(hand, TAP_HAND_LAST_ROW, 1, 1, "t"))),
  ];
}

const same = (cells: readonly Cell[]) => [...cells];
const FROG_TINTS: Record<CursorPhase, (cells: readonly Cell[]) => Cell[]> = {
  day: same,
  evening: sunsetRim,
  night: glowingSpots,
};

/** Every frame for one cursor style and phase. */
export function cursorFrames(style: CursorStyle, phase: CursorPhase): CursorFrames {
  if (style === "frog" || phase === "day") {
    const tint = style === "frog" ? FROG_TINTS[phase] : same;
    return { idle: finish(tint(parseMap(DART_FROG))), hover: tapFrames(tint) };
  }
  if (phase === "evening") {
    const bird = parseMap(BIRD);
    return {
      idle: finish(bird),
      hover: [finish(shiftRows(bird, PECK_LAST_ROW, 0, 1)), finish(bird)],
    };
  }
  return { idle: firefly(FIREFLY_HALO), hover: [firefly(FIREFLY_HOVER_HALO)] };
}

/** Which hover frame to show `elapsed` seconds after the pointer arrived. */
export function hoverFrame(elapsed: number, count: number): number {
  if (count <= 1) return 0;
  return Math.floor(Math.max(0, elapsed) / HOVER_FRAME_SECONDS) % count;
}

export interface SpriteBounds {
  readonly minX: number;
  readonly minY: number;
  readonly width: number;
  readonly height: number;
}

/** One box that fits every sprite, so frames can share a canvas and a hotspot. */
export function unionBounds(sprites: readonly Sprite[]): SpriteBounds {
  const all = sprites.flat();
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y);
  const minX = Math.min(0, ...xs);
  const minY = Math.min(0, ...ys);
  return {
    minX,
    minY,
    width: Math.max(...xs) - minX + 1,
    height: Math.max(...ys) - minY + 1,
  };
}
