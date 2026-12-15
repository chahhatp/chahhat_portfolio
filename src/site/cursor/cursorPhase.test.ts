import { describe, expect, it } from "vitest";
import { cursorPhase, pointerPageProgress } from "./cursorPhase";

describe("cursorPhase", () => {
  it("is day below 30%", () => {
    expect(cursorPhase(0)).toBe("day");
    expect(cursorPhase(0.2999)).toBe("day");
  });

  it("is evening from 30% to 65%", () => {
    expect(cursorPhase(0.3)).toBe("evening");
    expect(cursorPhase(0.5)).toBe("evening");
    expect(cursorPhase(0.65)).toBe("evening");
  });

  it("is night above 65%", () => {
    expect(cursorPhase(0.6501)).toBe("night");
    expect(cursorPhase(1)).toBe("night");
  });
});

describe("pointerPageProgress", () => {
  it("is the pointer's page y as a fraction of the page height", () => {
    expect(pointerPageProgress(0, 4000)).toBe(0);
    expect(pointerPageProgress(2000, 4000)).toBe(0.5);
    expect(pointerPageProgress(4000, 4000)).toBe(1);
  });

  it("clamps to 0–1 and handles an empty page", () => {
    expect(pointerPageProgress(-10, 4000)).toBe(0);
    expect(pointerPageProgress(5000, 4000)).toBe(1);
    expect(pointerPageProgress(100, 0)).toBe(0);
  });
});
