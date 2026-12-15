import { describe, expect, it } from "vitest";
import { isPlaceholder } from "./placeholder";

describe("isPlaceholder", () => {
  it("spots [bracketed placeholders]", () => {
    expect(isPlaceholder("[GitHub link to this site's code]")).toBe(true);
    expect(isPlaceholder("  [Year] ")).toBe(true);
  });

  it("passes real values", () => {
    expect(isPlaceholder("https://github.com/someone/site")).toBe(false);
    expect(isPlaceholder("Built in [2025]")).toBe(false);
    expect(isPlaceholder("")).toBe(false);
  });
});
