import { describe, expect, it } from "vitest";
import {
  BUTTERFLY_BODY,
  BUTTERFLY_PALETTES,
  BUTTERFLY_SHAPES,
  SHAPE_IDS,
  allButterflyLooks,
  butterflyFrame,
  butterflyPixels,
  type ButterflyLook,
} from "./butterflies";

const bounds = (look: ButterflyLook, narrow: boolean) => {
  const pixels = butterflyPixels(look, narrow);
  const xs = pixels.map((p) => p.x);
  const ys = pixels.map((p) => p.y);
  return {
    width: Math.max(...xs) - Math.min(...xs) + 1,
    height: Math.max(...ys) - Math.min(...ys) + 1,
  };
};

describe("BUTTERFLY_SHAPES", () => {
  it.each([
    ["A", 5, 4],
    ["E", 5, 5],
    ["B", 7, 7],
    ["C", 9, 7],
  ] as const)("shape %s is %i×%i with rows of equal length", (id, width, height) => {
    const rows = BUTTERFLY_SHAPES[id];
    expect(rows).toHaveLength(height);
    for (const row of rows) expect(row).toHaveLength(width);
  });
});

describe("butterflyPixels", () => {
  it.each(SHAPE_IDS.map((id, shape) => [id, shape] as const))(
    "draws shape %s at its map size, and twice as big at scale ×2",
    (id, shape) => {
      const rows = BUTTERFLY_SHAPES[id];
      expect(bounds({ shape, palette: 0, scale: 0 }, false)).toEqual({
        width: rows[0].length,
        height: rows.length,
      });
      expect(bounds({ shape, palette: 0, scale: 1 }, false)).toEqual({
        width: rows[0].length * 2,
        height: rows.length * 2,
      });
    },
  );

  it("squashes the wings to about 60% for the flap frame, keeping the body", () => {
    for (let shape = 0; shape < SHAPE_IDS.length; shape++) {
      const look = { shape, palette: 3, scale: 0 };
      const open = bounds(look, false).width;
      const narrow = bounds(look, true).width;
      expect(narrow).toBeLessThan(open);
      expect(narrow).toBeGreaterThanOrEqual(Math.floor(open * 0.6));
      const body = (n: boolean) =>
        butterflyPixels(look, n).filter((p) => p.color === BUTTERFLY_BODY).length;
      expect(body(true)).toBe(body(false));
    }
  });

  it("centres the body on x = 0", () => {
    for (const narrow of [false, true]) {
      const body = butterflyPixels({ shape: 3, palette: 0, scale: 0 }, narrow).filter(
        (p) => p.color === BUTTERFLY_BODY,
      );
      for (const p of body) expect(p.x).toBe(0);
    }
  });

  it("paints wings and accents from the chosen palette", () => {
    const [wing, accent] = BUTTERFLY_PALETTES[7];
    const colours = new Set(
      butterflyPixels({ shape: 2, palette: 7, scale: 0 }, false).map((p) => p.color),
    );
    expect(colours).toEqual(new Set([wing, accent, BUTTERFLY_BODY]));
  });
});

describe("butterflyFrame", () => {
  it("gives every look × frame its own atlas slot, in allButterflyLooks order", () => {
    const looks = allButterflyLooks();
    expect(looks).toHaveLength(4 * 10 * 2);
    const indices = looks.flatMap((look) => [butterflyFrame(look, 0), butterflyFrame(look, 1)]);
    expect(indices).toEqual(indices.map((_, i) => i));
  });
});
