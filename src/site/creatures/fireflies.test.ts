import { describe, expect, it } from "vitest";
import {
  FIREFLY_GLOW,
  FIREFLY_LIGHT,
  HALO_ALPHA,
  HALO_RADIUS,
  blink,
  butterflyBrightness,
  darknessAt,
  fireflyBrightness,
  fireflyPixels,
} from "./fireflies";

describe("fireflyPixels", () => {
  const pixels = fireflyPixels();
  const core = pixels.filter((p) => p.alpha === undefined);
  const halo = pixels.filter((p) => p.alpha !== undefined);

  it("has a solid 2×2 core in the two firefly yellows", () => {
    expect(core.map((p) => [p.x, p.y])).toEqual(
      expect.arrayContaining([
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1],
      ]),
    );
    expect(core).toHaveLength(4);
    expect(new Set(core.map((p) => p.color))).toEqual(new Set([FIREFLY_LIGHT, FIREFLY_GLOW]));
  });

  it("fades its halo out from the core", () => {
    for (const p of halo) {
      expect(p.alpha).toBeLessThanOrEqual(HALO_ALPHA);
      expect(Math.hypot(p.x - 0.5, p.y - 0.5)).toBeLessThanOrEqual(HALO_RADIUS);
    }
    const alphaAt = (x: number) => halo.find((p) => p.x === x && p.y === 0)?.alpha ?? 0;
    expect(alphaAt(2)).toBeGreaterThan(alphaAt(3));
  });
});

describe("brightness by time of day", () => {
  const height = 3800;

  it("gets darker down the page", () => {
    expect(darknessAt(0, height)).toBeLessThan(darknessAt(height / 2, height));
    expect(darknessAt(height / 2, height)).toBeLessThan(darknessAt(height, height));
  });

  it("dims fireflies to ×0.3 by day and lights them fully at night", () => {
    expect(fireflyBrightness(darknessAt(0, height))).toBeCloseTo(0.3);
    expect(fireflyBrightness(darknessAt(height, height))).toBeCloseTo(1);
  });

  it("dims butterflies to ×0.6 at night only", () => {
    expect(butterflyBrightness(darknessAt(0, height))).toBeCloseTo(1);
    expect(butterflyBrightness(darknessAt(height, height))).toBeCloseTo(0.6);
  });
});

describe("blink", () => {
  it("stays within 0–1 and spends time both on and off", () => {
    const samples = Array.from({ length: 2000 }, (_, i) => blink(i * 0.01, 1.3, 0.4));
    for (const s of samples) {
      expect(s).toBeGreaterThanOrEqual(0);
      expect(s).toBeLessThanOrEqual(1);
    }
    expect(samples.some((s) => s === 0)).toBe(true);
    expect(samples.filter((s) => s === 1).length).toBeGreaterThan(samples.length / 4);
  });
});
