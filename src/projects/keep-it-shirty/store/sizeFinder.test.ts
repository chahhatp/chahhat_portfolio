import { describe, expect, it } from "vitest";
import { findSize, SIZES, type Size } from "./sizeFinder";

const ALL_BUT_XXL: Size[] = ["XS", "S", "M", "L", "XL"];

describe("findSize", () => {
  it("keeps the usual size for a relaxed fit", () => {
    expect(findSize("M", "relaxed", ALL_BUT_XXL)).toEqual({
      size: "M",
      sizedUp: false,
      capped: false,
    });
  });

  it("goes one size up for extra roomy", () => {
    expect(findSize("S", "roomy", ALL_BUT_XXL)).toEqual({
      size: "M",
      sizedUp: true,
      capped: false,
    });
  });

  it("never picks a sold-out size: XL stays XL while XXL is sold out", () => {
    expect(findSize("XL", "roomy", ALL_BUT_XXL)).toEqual({
      size: "XL",
      sizedUp: false,
      capped: true,
    });
  });

  it("stays put at the largest size there is", () => {
    expect(findSize("XXL", "roomy", SIZES)).toEqual({ size: "XXL", sizedUp: false, capped: true });
  });

  it("gives no pick when the usual size is sold out", () => {
    expect(findSize("XXL", "relaxed", ALL_BUT_XXL)).toBeNull();
  });

  it("skips a size up that is sold out mid-range", () => {
    expect(findSize("M", "roomy", ["S", "M", "XL"])).toEqual({
      size: "M",
      sizedUp: false,
      capped: true,
    });
  });
});
