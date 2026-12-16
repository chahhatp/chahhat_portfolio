import { describe, expect, it } from "vitest";
import { contrastRatio, hexToRgb } from "@/lib/contrast";
import { AREA_SPLIT, PALETTE, PHI, SPACING, TYPE_SCALE } from "./tokens";

describe("Keep It Shirty tokens", () => {
  it("splits the area by φ and adds up to 100%", () => {
    const { cream, pink, forest, tangerine } = AREA_SPLIT;
    expect(cream + pink + forest + tangerine).toBeCloseTo(100, 5);
    expect(cream / pink).toBeCloseTo(PHI * PHI, 0);
    expect(forest / tangerine).toBeCloseTo(PHI, 1);
  });

  it("uses Fibonacci spacing and a type scale that grows by about φ", () => {
    for (let i = 2; i < SPACING.length; i++) {
      expect(SPACING[i]).toBe(SPACING[i - 1] + SPACING[i - 2]);
    }
    for (let i = 1; i < TYPE_SCALE.length; i++) {
      expect(TYPE_SCALE[i - 1] / TYPE_SCALE[i]).toBeCloseTo(PHI, 0);
    }
  });

  it("keeps the text pairs at 4.5:1 or more", () => {
    const ratio = (a: string, b: string) => contrastRatio(hexToRgb(a), hexToRgb(b));
    expect(ratio(PALETTE.white, PALETTE.heartPink)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(PALETTE.forest, PALETTE.cream)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(PALETTE.pinkInk, PALETTE.cream)).toBeGreaterThanOrEqual(4.5);
  });
});
