import { describe, expect, it } from "vitest";
import { goldenGuides, PHI } from "./layout";
import { caption, fileName, nextSeed, parseSeed, TITLE_LIMIT, titleCount } from "./posterFile";

describe("poster file helpers", () => {
  it("pads the seed to four digits in the file name", () => {
    expect(fileName(42)).toBe("poster-0042.png");
    expect(fileName(9999)).toBe("poster-9999.png");
  });

  it("prints the caption as on the poster", () => {
    expect(caption(42, "Golden dots", "Garden")).toBe("No. 0042 · Golden dots · Garden");
  });

  it.each([
    ["42", 42],
    [" 0042 ", 42],
    ["9999", 9999],
    ["", null],
    ["10000", null],
    ["-1", null],
    ["4.2", null],
    ["abc", null],
  ])("parses %j as %j", (text, expected) => {
    expect(parseSeed(text)).toBe(expected);
  });

  it("never shuffles to the same seed", () => {
    expect(nextSeed(5000, () => 0.5)).toBe(5001);
    expect(nextSeed(9999, () => 0.99999)).toBe(0);
    expect(nextSeed(1, () => 0.5)).toBe(5000);
  });

  it("counts title characters up to the limit", () => {
    expect(titleCount("Golden hour")).toEqual({ used: 11, atLimit: false });
    expect(titleCount("x".repeat(TITLE_LIMIT))).toEqual({ used: TITLE_LIMIT, atLimit: true });
  });
});

describe("goldenGuides", () => {
  it("splits each edge at 1/φ from both sides", () => {
    const { vertical, horizontal } = goldenGuides(1000, 1414);
    expect(vertical[1]).toBeCloseTo(1000 / PHI);
    expect(vertical[0] + vertical[1]).toBeCloseTo(1000);
    expect(horizontal[1] / horizontal[0]).toBeCloseTo(PHI);
  });
});
