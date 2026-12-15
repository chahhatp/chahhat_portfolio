import { describe, expect, it } from "vitest";
import {
  BAYER_4,
  REFERENCE_ART_WIDTH,
  bayerThreshold,
  clamp01,
  dithered,
  hexToRgb,
  scaledCount,
  swayOffset,
  valueNoise,
} from "./pixels";

describe("hexToRgb", () => {
  it("parses #RRGGBB", () => {
    expect(hexToRgb("#F4FBFF")).toEqual([244, 251, 255]);
    expect(hexToRgb("#0A0B1C")).toEqual([10, 11, 28]);
  });
});

describe("clamp01", () => {
  it("clamps to [0, 1]", () => {
    expect(clamp01(-2)).toBe(0);
    expect(clamp01(0.4)).toBe(0.4);
    expect(clamp01(3)).toBe(1);
  });
});

describe("BAYER_4", () => {
  it("holds every threshold 0–15 exactly once", () => {
    expect([...BAYER_4.flat()].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 16 }, (_, i) => i),
    );
  });
});

describe("dithered", () => {
  const onTile = (strength: number) => {
    let on = 0;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (dithered(x, y, strength)) on++;
    return on;
  };

  it("turns on about `strength` of a 4×4 tile", () => {
    expect(onTile(0)).toBe(0);
    expect(onTile(0.5)).toBe(8);
    expect(onTile(1)).toBe(16);
  });

  it("repeats every 4 px", () => {
    expect(bayerThreshold(1, 2)).toBe(bayerThreshold(5, 6));
  });
});

describe("valueNoise", () => {
  it("is deterministic and within [0, 1)", () => {
    for (let i = 0; i < 200; i++) {
      const n = valueNoise(i * 3.7, i * 1.3, 70, 46, 1);
      expect(n).toBe(valueNoise(i * 3.7, i * 1.3, 70, 46, 1));
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });

  it("changes smoothly between neighbouring pixels", () => {
    for (let x = 0; x < 140; x++) {
      expect(
        Math.abs(valueNoise(x + 1, 10, 70, 46, 1) - valueNoise(x, 10, 70, 46, 1)),
      ).toBeLessThan(0.05);
    }
  });
});

describe("scaledCount", () => {
  it("keeps the spec count at the reference width and scales with width", () => {
    expect(scaledCount(170, REFERENCE_ART_WIDTH)).toBe(170);
    expect(scaledCount(170, REFERENCE_ART_WIDTH / 2)).toBe(85);
  });

  it("never drops below the minimum", () => {
    expect(scaledCount(10, 20, 5)).toBe(5);
  });
});

describe("swayOffset", () => {
  it("returns whole pixels within ±amplitude", () => {
    for (let t = 0; t < 20; t += 0.1) {
      const offset = swayOffset(t, 1.3, 0.5, 3, true);
      expect(Number.isInteger(offset)).toBe(true);
      expect(Math.abs(offset)).toBeLessThanOrEqual(3);
    }
  });

  it("is exactly 0 (not -0) when still", () => {
    expect(Object.is(swayOffset(9, 1, 0, 2, false), 0)).toBe(true);
    expect(Object.is(swayOffset(Math.PI, 1, 0, 0.2, true), 0)).toBe(true);
  });
});
