import { describe, expect, it } from "vitest";
import { contrastRatio, hexToRgb, over } from "@/lib/contrast";
import { glass, ground, pageLeafOpacity, pageLeaves, palette, phoneLeaves, text } from "./tokens";

const AA = 4.5;

function onGlass(textHex: string, pane: { tint: string; alpha: number }, behind: string) {
  return contrastRatio(hexToRgb(textHex), over(hexToRgb(pane.tint), pane.alpha, hexToRgb(behind)));
}

describe("glass stays readable (≥ 4.5:1 whatever is behind it)", () => {
  it.each([ground, ...pageLeaves])("dark glass over %s", (behind) => {
    expect(onGlass(palette.linen, glass.dark, behind)).toBeGreaterThanOrEqual(AA);
    expect(onGlass(text.mutedOnDark, glass.dark, behind)).toBeGreaterThanOrEqual(AA);
  });

  it.each(pageLeaves)("plain page text over a half-strength %s leaf", (leaf) => {
    const dimmed = { tint: leaf, alpha: pageLeafOpacity };
    expect(onGlass(palette.linen, dimmed, ground)).toBeGreaterThanOrEqual(AA);
    expect(onGlass(text.mutedOnDark, dimmed, ground)).toBeGreaterThanOrEqual(AA);
  });

  it.each(phoneLeaves)("light glass over %s", (behind) => {
    expect(onGlass(palette.bark, glass.light, behind)).toBeGreaterThanOrEqual(AA);
    expect(onGlass(text.mutedOnLight, glass.light, behind)).toBeGreaterThanOrEqual(AA);
    expect(onGlass(text.errorOnLight, glass.light, behind)).toBeGreaterThanOrEqual(AA);
  });

  it.each([ground, ...pageLeaves])("moss eyebrow on light glass over the page's %s", (behind) => {
    expect(onGlass(palette.moss, glass.light, behind)).toBeGreaterThanOrEqual(AA);
  });
});

describe("phone screen", () => {
  it.each([palette.leaf, palette.moss])("linen text straight on %s passes", (behind) => {
    expect(contrastRatio(hexToRgb(palette.linen), hexToRgb(behind))).toBeGreaterThanOrEqual(AA);
  });
});

describe("buttons", () => {
  it("white on leaf (primary) and bark on sage (secondary) pass", () => {
    expect(contrastRatio(hexToRgb("#FFFFFF"), hexToRgb(palette.leaf))).toBeGreaterThanOrEqual(AA);
    expect(contrastRatio(hexToRgb(palette.bark), hexToRgb(palette.sage))).toBeGreaterThanOrEqual(
      AA,
    );
  });
});

describe("full-width actions on the phone's green screen", () => {
  it("sage stands out from leaf enough to see the button (≥ 3:1)", () => {
    expect(contrastRatio(hexToRgb(palette.sage), hexToRgb(palette.leaf))).toBeGreaterThanOrEqual(3);
  });
});

describe("contrast helpers", () => {
  it("matches the WCAG extremes", () => {
    expect(contrastRatio(hexToRgb("#000000"), hexToRgb("#FFFFFF"))).toBeCloseTo(21, 5);
    expect(contrastRatio(hexToRgb("#777777"), hexToRgb("#777777"))).toBe(1);
  });

  it("rejects a colour it can't read", () => {
    expect(() => hexToRgb("red")).toThrow();
  });
});
