import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/rng";
import { DEFAULT_SETTINGS } from "../posterFile";
import { ART_BOX } from "../layout";
import { PALETTES } from "../palettes";
import { dots } from "./dots";
import { drawPattern, PATTERNS, PATTERN_IDS } from "./index";
import type { PatternInput } from "./types";

const input = (density: number): PatternInput => ({
  density,
  colors: PALETTES.garden.colors,
  box: ART_BOX,
});

describe.each(PATTERN_IDS)("%s pattern", (id) => {
  const pattern = PATTERNS[id];

  it("gives the same shapes for the same seed", () => {
    expect(pattern(input(60), createRng(42))).toEqual(pattern(input(60), createRng(42)));
  });

  it("gives different shapes for a different seed", () => {
    expect(pattern(input(60), createRng(42))).not.toEqual(pattern(input(60), createRng(43)));
  });

  it("draws more shapes at higher density", () => {
    const sparse = pattern(input(20), createRng(1)).length;
    const dense = pattern(input(100), createRng(1)).length;
    expect(dense).toBeGreaterThan(sparse);
  });

  it("only uses the palette's colours", () => {
    const colors = new Set<string>(PALETTES.garden.colors);
    for (const shape of pattern(input(60), createRng(7))) {
      const color = shape.kind === "circle" ? shape.fill : (shape.fill ?? shape.stroke);
      expect(colors.has(color ?? "")).toBe(true);
    }
  });
});

describe("dots", () => {
  it("keeps every dot inside the art box", () => {
    for (const dot of dots(input(100), createRng(9))) {
      if (dot.kind !== "circle") throw new Error("expected circles");
      expect(dot.cx).toBeGreaterThanOrEqual(ART_BOX.x);
      expect(dot.cx).toBeLessThanOrEqual(ART_BOX.x + ART_BOX.width);
      expect(dot.cy).toBeGreaterThanOrEqual(ART_BOX.y);
      expect(dot.cy).toBeLessThanOrEqual(ART_BOX.y + ART_BOX.height);
    }
  });
});

describe("drawPattern", () => {
  it("is a pure function of the settings", () => {
    expect(drawPattern(DEFAULT_SETTINGS)).toEqual(drawPattern({ ...DEFAULT_SETTINGS }));
  });

  it("ignores the title (it is printed, not drawn)", () => {
    expect(drawPattern({ ...DEFAULT_SETTINGS, title: "Other" })).toEqual(
      drawPattern(DEFAULT_SETTINGS),
    );
  });
});
