import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScrolledPast } from "./useScrolledPast";

let bottom = 800;
let frames: FrameRequestCallback[] = [];

/** Scroll, then run the animation frame the hook asked for. */
function scroll() {
  act(() => {
    window.dispatchEvent(new Event("scroll"));
    frames.splice(0).forEach((cb) => cb(0));
  });
}

beforeEach(() => {
  const hero = document.createElement("section");
  hero.id = "hero";
  hero.getBoundingClientRect = () => ({ bottom }) as DOMRect;
  document.body.append(hero);
  frames = [];
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => frames.push(cb));
});

afterEach(() => {
  document.getElementById("hero")?.remove();
  vi.restoreAllMocks();
  bottom = 800;
});

describe("useScrolledPast", () => {
  it("is false while the element is on screen", () => {
    const { result } = renderHook(() => useScrolledPast("hero"));
    expect(result.current).toBe(false);
  });

  it("is already true when the page opens below the element", () => {
    bottom = -400;
    const { result } = renderHook(() => useScrolledPast("hero"));
    expect(result.current).toBe(true);
  });

  it("follows scrolling down and back up", () => {
    const { result } = renderHook(() => useScrolledPast("hero"));
    bottom = -10;
    scroll();
    expect(result.current).toBe(true);
    bottom = 50;
    scroll();
    expect(result.current).toBe(false);
  });
});
