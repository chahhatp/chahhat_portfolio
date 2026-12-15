import { describe, expect, it } from "vitest";
import { scrollProgress } from "./scrollProgress";

describe("scrollProgress", () => {
  it("is 0 at the top and 1 at the bottom", () => {
    expect(scrollProgress(0, 3800, 900)).toBe(0);
    expect(scrollProgress(2900, 3800, 900)).toBe(1);
    expect(scrollProgress(1450, 3800, 900)).toBe(0.5);
  });

  it("is 0 when the page does not scroll", () => {
    expect(scrollProgress(0, 800, 900)).toBe(0);
    expect(scrollProgress(0, 900, 900)).toBe(0);
  });

  it("clamps overscroll (iOS rubber-banding)", () => {
    expect(scrollProgress(-40, 3800, 900)).toBe(0);
    expect(scrollProgress(3000, 3800, 900)).toBe(1);
  });
});
