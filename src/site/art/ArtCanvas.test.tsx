import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ArtCanvas } from "./ArtCanvas";
import type { ArtRenderer } from "./useArtCanvas";

interface Scene {
  readonly width: number;
}

let reducedMotion = false;
let hidden = false;
let frames = new Map<number, FrameRequestCallback>();
let nextFrame = 1;

/** Runs every pending animation frame once at time `now` (ms). */
function tick(now: number) {
  const pending = [...frames.values()];
  frames = new Map();
  act(() => pending.forEach((callback) => callback(now)));
}

function makeRenderer(options: Pick<ArtRenderer<Scene>, "fps"> = {}) {
  return {
    measure: vi.fn(() => ({ width: 100, height: 20 })),
    build: vi.fn(({ width }: { width: number }) => ({ width })),
    draw: vi.fn(),
    ...options,
  } satisfies ArtRenderer<Scene>;
}

beforeEach(() => {
  reducedMotion = false;
  hidden = false;
  frames = new Map();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
    () => ({ imageSmoothingEnabled: true }) as unknown as CanvasRenderingContext2D,
  );
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("reduced-motion") ? reducedMotion : true,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    const id = nextFrame++;
    frames.set(id, callback);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => frames.delete(id));
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("ArtCanvas", () => {
  it("is decorative: hidden from assistive tech and click-through", () => {
    const { container } = render(<ArtCanvas renderer={makeRenderer()} className="fixed" />);
    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveAttribute("aria-hidden", "true");
    expect(wrapper).toHaveClass("pointer-events-none", "fixed");
  });

  it("sizes the canvas in art pixels and scales it up crisply", () => {
    const renderer = makeRenderer();
    const { container } = render(<ArtCanvas renderer={renderer} />);
    const canvas = container.querySelector("canvas");
    expect(canvas).toHaveProperty("width", 100);
    expect(canvas).toHaveProperty("height", 20);
    expect(canvas?.style.width).toBe("400px");
    expect(canvas?.style.height).toBe("80px");
    expect(renderer.build).toHaveBeenCalledTimes(1);
  });

  it("animates every frame until unmounted", () => {
    const renderer = makeRenderer();
    const { unmount } = render(<ArtCanvas renderer={renderer} />);
    tick(1000);
    tick(1016);
    expect(renderer.draw).toHaveBeenCalledTimes(2);
    expect(renderer.draw).toHaveBeenLastCalledWith(
      expect.anything(),
      { width: 100 },
      1.016,
      true,
      expect.closeTo(0.016, 5),
    );
    unmount();
    expect(frames.size).toBe(0);
  });

  it("passes the time since the previous frame, capped so physics never jumps", () => {
    const renderer = makeRenderer();
    render(<ArtCanvas renderer={renderer} />);
    tick(0);
    tick(2000);
    expect(renderer.draw.mock.calls.map((call) => call[4])).toEqual([0, 0.05]);
  });

  it("caps redraws at `fps`", () => {
    const renderer = makeRenderer({ fps: 12 });
    render(<ArtCanvas renderer={renderer} />);
    for (let now = 0; now <= 1000; now += 1000 / 60) tick(now);
    expect(renderer.draw.mock.calls.length).toBeGreaterThanOrEqual(11);
    expect(renderer.draw.mock.calls.length).toBeLessThanOrEqual(13);
  });

  it("draws one still frame under reduced motion", () => {
    reducedMotion = true;
    const renderer = makeRenderer();
    render(<ArtCanvas renderer={renderer} />);
    tick(500);
    tick(516);
    expect(renderer.draw).toHaveBeenCalledTimes(1);
    expect(renderer.draw).toHaveBeenCalledWith(expect.anything(), { width: 100 }, 0.5, false, 0);
  });

  it("pauses while the tab is hidden and resumes when it is shown", () => {
    const renderer = makeRenderer();
    render(<ArtCanvas renderer={renderer} />);
    hidden = true;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(frames.size).toBe(0);

    hidden = false;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    tick(100);
    expect(renderer.draw).toHaveBeenCalledTimes(1);
  });

  it("starts the renderer's listeners on mount and stops them on unmount", () => {
    const detach = vi.fn();
    const renderer = { ...makeRenderer(), attach: vi.fn(() => detach) };
    const { unmount } = render(<ArtCanvas renderer={renderer} />);
    expect(renderer.attach).toHaveBeenCalledTimes(1);
    expect(detach).not.toHaveBeenCalled();
    unmount();
    expect(detach).toHaveBeenCalledTimes(1);
  });

  it("shares one animation frame between canvases", () => {
    const first = makeRenderer();
    const second = makeRenderer();
    render(
      <>
        <ArtCanvas renderer={first} />
        <ArtCanvas renderer={second} />
      </>,
    );
    expect(frames.size).toBe(1);
    tick(100);
    expect(first.draw).toHaveBeenCalledTimes(1);
    expect(second.draw).toHaveBeenCalledTimes(1);
  });

  it("mounts and unmounts cleanly without a 2D context", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const renderer = makeRenderer();
    const { unmount } = render(<ArtCanvas renderer={renderer} />);
    expect(renderer.build).not.toHaveBeenCalled();
    expect(() => unmount()).not.toThrow();
  });
});
