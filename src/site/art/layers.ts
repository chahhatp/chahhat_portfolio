/**
 * DOM side of the pixel art: rasterises pixels into offscreen canvases
 * (pre-rendered once) and draws atlas frames each animation frame.
 */
import { packSprites, type AtlasLayout, type Sprite } from "./atlas";
import { hexToRgb, type Pixel, type Rgb } from "./pixels";

export type Layer = HTMLCanvasElement;
type Paint = { color: string; alpha: number } | null;

const rgbCache = new Map<string, Rgb>();

function cachedRgb(hex: string): Rgb {
  let rgb = rgbCache.get(hex);
  if (!rgb) {
    rgb = hexToRgb(hex);
    rgbCache.set(hex, rgb);
  }
  return rgb;
}

/** Runs `write` against a fresh RGBA buffer, then copies it into a new canvas. */
function rasterise(width: number, height: number, write: (data: Uint8ClampedArray) => void) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const ctx = layer.getContext("2d");
  if (!ctx) return layer;
  const image = ctx.createImageData(width, height);
  write(image.data);
  ctx.putImageData(image, 0, 0);
  return layer;
}

function writePixel(
  data: Uint8ClampedArray,
  stride: number,
  x: number,
  y: number,
  color: string,
  alpha = 1,
) {
  const [r, g, b] = cachedRgb(color);
  const i = (y * stride + x) * 4;
  data[i] = r;
  data[i + 1] = g;
  data[i + 2] = b;
  data[i + 3] = Math.round(alpha * 255);
}

/** A layer from a ready-made RGBA buffer (ImageData layout). */
export function rgbaLayer(width: number, height: number, rgba: Uint8ClampedArray): Layer {
  return rasterise(width, height, (data) => data.set(rgba));
}

/** A layer painted by asking `paint` for every pixel. */
export function paintedLayer(
  width: number,
  height: number,
  paint: (x: number, y: number) => Paint,
): Layer {
  return rasterise(width, height, (data) => {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const p = paint(x, y);
        if (p) writePixel(data, width, x, y, p.color, p.alpha);
      }
    }
  });
}

/** A layer holding the given pixels; pixels outside it are dropped. Later pixels win. */
export function pixelLayer(width: number, height: number, pixels: Iterable<Pixel>): Layer {
  return rasterise(width, height, (data) => {
    for (const p of pixels) {
      if (p.x < 0 || p.y < 0 || p.x >= width || p.y >= height) continue;
      writePixel(data, width, p.x, p.y, p.color, p.alpha);
    }
  });
}

export interface SpriteAtlas extends AtlasLayout {
  readonly sheet: Layer;
}

/** Packs sprites into one pre-rendered sheet (see {@link packSprites}). */
export function buildAtlas(sprites: readonly Sprite[]): SpriteAtlas {
  const layout = packSprites(sprites);
  const sheet = rasterise(layout.width, layout.height, (data) => {
    sprites.forEach((sprite, i) => {
      const frame = layout.frames[i];
      for (const p of sprite) {
        writePixel(
          data,
          layout.width,
          frame.sx + p.x - frame.dx,
          frame.sy + p.y - frame.dy,
          p.color,
          p.alpha,
        );
      }
    });
  });
  return { ...layout, sheet };
}

/** Several frames of one item (e.g. sway offsets), stored back to back in an atlas. */
export interface FrameSet<T> {
  readonly item: T;
  /** Atlas index of the item's first frame. */
  readonly firstFrame: number;
}

/** Packs every item's frames into one atlas and records where each item's frames start. */
export function buildFrameSets<T>(
  items: readonly T[],
  frames: (item: T) => readonly Sprite[],
): { sets: FrameSet<T>[]; atlas: SpriteAtlas } {
  const sprites: Sprite[] = [];
  const sets = items.map((item) => {
    const firstFrame = sprites.length;
    sprites.push(...frames(item));
    return { item, firstFrame };
  });
  return { sets, atlas: buildAtlas(sprites) };
}

/** Draws frame `index` with its sprite anchor at (`x`, `y`). */
export function drawFrame(
  ctx: CanvasRenderingContext2D,
  atlas: SpriteAtlas,
  index: number,
  x: number,
  y: number,
) {
  const f = atlas.frames[index];
  if (f.width === 0) return;
  ctx.drawImage(atlas.sheet, f.sx, f.sy, f.width, f.height, x + f.dx, y + f.dy, f.width, f.height);
}
