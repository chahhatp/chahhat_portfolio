import { describe, expect, it } from "vitest";
import {
  BAYER_4,
  DITHER_STEP,
  SKY_STOPS,
  ditherChannel,
  hexToRgb,
  interpolateStops,
  renderSky,
  skyDarkness,
  valueNoise,
} from "./sky";

describe("hexToRgb", () => {
  it("parses #RRGGBB", () => {
    expect(hexToRgb("#F4FBFF")).toEqual([244, 251, 255]);
    expect(hexToRgb("#0A0B1C")).toEqual([10, 11, 28]);
  });
});

describe("interpolateStops", () => {
  it("returns each stop colour exactly at its y", () => {
    for (const stop of SKY_STOPS) {
      expect(interpolateStops(stop.y)).toEqual(hexToRgb(stop.color));
    }
  });

  it("blends linearly halfway between two stops", () => {
    // 0 → #F4FBFF, 110 → #BFE6FF
    const [r, g, b] = interpolateStops(55);
    expect(r).toBeCloseTo((244 + 191) / 2);
    expect(g).toBeCloseTo((251 + 230) / 2);
    expect(b).toBeCloseTo(255);
  });

  it("clamps above the top and below the bottom", () => {
    expect(interpolateStops(-40)).toEqual(hexToRgb("#F4FBFF"));
    expect(interpolateStops(2000)).toEqual(hexToRgb("#0A0B1C"));
  });
});

describe("BAYER_4", () => {
  it("holds every threshold 0–15 exactly once", () => {
    expect([...BAYER_4.flat()].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 16 }, (_, i) => i),
    );
  });
});

describe("ditherChannel", () => {
  it("always returns a multiple of the step within 0–255", () => {
    for (let v = 0; v <= 255; v += 0.5) {
      for (let x = 0; x < 4; x++) {
        for (let y = 0; y < 4; y++) {
          const c = ditherChannel(v, x, y);
          expect(c % DITHER_STEP).toBe(0);
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThanOrEqual(255);
          expect(Math.abs(c - v)).toBeLessThan(DITHER_STEP);
        }
      }
    }
  });

  it("leaves exact steps unchanged", () => {
    expect(ditherChannel(150, 0, 0)).toBe(150);
    expect(ditherChannel(150, 3, 3)).toBe(150);
  });

  it("rounds up only where the Bayer threshold is high enough", () => {
    // 100 = 33.33 steps: rounds up when (bayer + 0.5) / 16 >= 2/3, i.e. bayer >= 11.
    const ups = BAYER_4.flatMap((row, y) => row.map((_, x) => ditherChannel(100, x, y)));
    expect(ups.filter((c) => c === 102)).toHaveLength(5);
    expect(ups.filter((c) => c === 99)).toHaveLength(11);
  });

  it("averages to the input across one 4×4 tile", () => {
    let sum = 0;
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) sum += ditherChannel(100, x, y);
    expect(sum / 16).toBeCloseTo(100, 0);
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

describe("renderSky", () => {
  const width = 24;
  const pixels = renderSky(width);

  it("returns an ImageData-sized opaque RGBA buffer", () => {
    expect(pixels).toHaveLength(width * 950 * 4);
    for (let i = 3; i < pixels.length; i += 4) expect(pixels[i]).toBe(255);
  });

  it("is deterministic", () => {
    expect(renderSky(width)).toEqual(pixels);
  });

  it("is near-white at the top and deep night at the bottom", () => {
    const top = [pixels[0], pixels[1], pixels[2]];
    const last = (950 * width - 1) * 4;
    const bottom = [pixels[last], pixels[last + 1], pixels[last + 2]];
    expect(top[2]).toBeGreaterThan(240);
    expect(Math.max(...bottom)).toBeLessThan(35);
  });

  it("stretches the stop table to a custom height", () => {
    const short = renderSky(4, 95);
    expect(short).toHaveLength(4 * 95 * 4);
  });
});

describe("skyDarkness", () => {
  it("grows from day to night", () => {
    expect(skyDarkness(0)).toBeLessThan(0.1);
    expect(skyDarkness(450)).toBeLessThan(skyDarkness(600));
    expect(skyDarkness(950)).toBeGreaterThan(0.9);
  });
});
