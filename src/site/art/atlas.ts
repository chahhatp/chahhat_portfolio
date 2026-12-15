/**
 * Packs many small sprites into one sheet so a frame costs one `drawImage`
 * per sprite instead of one `fillRect` per pixel. Pure: the DOM side lives
 * in `layers.ts`.
 */
import type { Pixel } from "./pixels";

/** A sprite is a set of pixels around an anchor at (0, 0); coordinates may be negative. */
export type Sprite = readonly Pixel[];

export interface AtlasFrame {
  /** Position of the frame on the sheet. */
  readonly sx: number;
  readonly sy: number;
  readonly width: number;
  readonly height: number;
  /** Where the frame's top-left sits relative to the sprite's anchor. */
  readonly dx: number;
  readonly dy: number;
}

export interface AtlasLayout {
  readonly width: number;
  readonly height: number;
  readonly frames: readonly AtlasFrame[];
}

/** Keeps sheets well below every browser's canvas size limit. */
export const MAX_SHEET_WIDTH = 1024;

/** One empty column/row between frames so neighbours never bleed into each other. */
const GAP = 1;

/**
 * Shelf packing: frames go left to right, starting a new row when the sheet
 * is full. Each frame is cropped to its sprite's bounding box. Empty sprites
 * get a 0×0 frame.
 */
export function packSprites(sprites: readonly Sprite[], maxWidth = MAX_SHEET_WIDTH): AtlasLayout {
  const frames: AtlasFrame[] = [];
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  let sheetWidth = 0;

  for (const sprite of sprites) {
    if (sprite.length === 0) {
      frames.push({ sx: 0, sy: 0, width: 0, height: 0, dx: 0, dy: 0 });
      continue;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const p of sprite) {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
    }
    const width = maxX - minX + 1;
    const height = maxY - minY + 1;
    if (x > 0 && x + width > maxWidth) {
      x = 0;
      y += rowHeight + GAP;
      rowHeight = 0;
    }
    frames.push({ sx: x, sy: y, width, height, dx: minX, dy: minY });
    x += width + GAP;
    rowHeight = Math.max(rowHeight, height);
    sheetWidth = Math.max(sheetWidth, x - GAP);
  }

  return { width: Math.max(1, sheetWidth), height: Math.max(1, y + rowHeight), frames };
}
