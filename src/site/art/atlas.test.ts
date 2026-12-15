import { describe, expect, it } from "vitest";
import { packSprites, type Sprite } from "./atlas";

const box = (x0: number, y0: number, w: number, h: number): Sprite =>
  Array.from({ length: w * h }, (_, i) => ({
    x: x0 + (i % w),
    y: y0 + Math.floor(i / w),
    color: "#FFFFFF",
  }));

describe("packSprites", () => {
  it("crops each frame to its sprite and remembers the anchor offset", () => {
    const { frames } = packSprites([box(-2, -4, 5, 5)]);
    expect(frames[0]).toEqual({ sx: 0, sy: 0, width: 5, height: 5, dx: -2, dy: -4 });
  });

  it("places frames side by side with a 1-px gap, wrapping into a new row", () => {
    const layout = packSprites([box(0, 0, 4, 3), box(0, 0, 4, 2), box(0, 0, 4, 5)], 10);
    expect(layout.frames.map((f) => [f.sx, f.sy])).toEqual([
      [0, 0],
      [5, 0],
      [0, 4],
    ]);
    expect(layout).toMatchObject({ width: 9, height: 9 });
  });

  it("never overlaps frames", () => {
    const sprites = Array.from({ length: 40 }, (_, i) => box(0, 0, 1 + (i % 7), 1 + (i % 5)));
    const { frames } = packSprites(sprites, 32);
    for (let a = 0; a < frames.length; a++) {
      for (let b = a + 1; b < frames.length; b++) {
        const fa = frames[a];
        const fb = frames[b];
        const apart =
          fa.sx + fa.width <= fb.sx ||
          fb.sx + fb.width <= fa.sx ||
          fa.sy + fa.height <= fb.sy ||
          fb.sy + fb.height <= fa.sy;
        expect(apart).toBe(true);
      }
    }
  });

  it("gives empty sprites an empty frame", () => {
    const { frames, width, height } = packSprites([[]]);
    expect(frames[0]).toMatchObject({ width: 0, height: 0 });
    expect(width).toBeGreaterThan(0);
    expect(height).toBeGreaterThan(0);
  });
});
