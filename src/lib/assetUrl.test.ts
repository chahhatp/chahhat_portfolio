import { describe, expect, it } from "vitest";
import { assetUrl } from "./assetUrl";

describe("assetUrl", () => {
  it("keeps root-relative paths at the root base", () => {
    expect(assetUrl("/covers/engine.png", "/")).toBe("/covers/engine.png");
  });

  it("prefixes the GitHub Pages sub-path", () => {
    expect(assetUrl("/covers/engine.png", "/chahhat_portfolio/")).toBe(
      "/chahhat_portfolio/covers/engine.png",
    );
  });

  it("accepts paths without a leading slash", () => {
    expect(assetUrl("resume.pdf", "/chahhat_portfolio/")).toBe("/chahhat_portfolio/resume.pdf");
  });
});
