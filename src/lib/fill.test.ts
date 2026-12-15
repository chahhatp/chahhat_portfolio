import { describe, expect, it } from "vitest";
import { fill } from "./fill";

describe("fill", () => {
  it("fills every named slot", () => {
    expect(fill("{done} of {total} watered today", { done: 1, total: 3 })).toBe(
      "1 of 3 watered today",
    );
  });

  it("leaves unknown slots alone so a missing value is easy to spot", () => {
    expect(fill("Water {name}", {})).toBe("Water {name}");
  });
});
