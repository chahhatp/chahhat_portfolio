import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/rng";
import {
  BLINK,
  FIREFLY_COLORS,
  FIREFLY_FRAMES,
  HALO,
  HALO_FRAME,
  WING_ALPHA,
  advanceBlink,
  allFireflyStates,
  blinkGlow,
  butterflyBrightness,
  createBlink,
  darknessAt,
  fireflyBodyAlpha,
  fireflyFrame,
  fireflyGlowFactor,
  fireflyPixels,
  haloPixels,
  type Blink,
  type BlinkPhase,
} from "./fireflies";

describe("fireflyPixels", () => {
  it("copies the 5×3 spec map for both wing frames", () => {
    for (const rows of FIREFLY_FRAMES) {
      expect(rows).toHaveLength(3);
      for (const row of rows) expect(row).toHaveLength(5);
    }
    for (const frame of [0, 1]) {
      const pixels = fireflyPixels({ frame, lit: true, mirrored: false });
      const xs = pixels.map((p) => p.x);
      expect(Math.max(...xs) - Math.min(...xs) + 1).toBe(5);
    }
  });

  it("anchors on the 2×2 tail, which glows lit or dim", () => {
    const tail = (lit: boolean, mirrored: boolean) =>
      fireflyPixels({ frame: 0, lit, mirrored })
        .filter((p) => p.color === (lit ? FIREFLY_COLORS.tail : FIREFLY_COLORS.tailDim))
        .map((p) => `${p.x},${p.y}`)
        .sort();
    const square = ["0,0", "0,1", "1,0", "1,1"];
    expect(tail(true, false)).toEqual(square);
    expect(tail(false, false)).toEqual(square);
    expect(tail(true, true)).toEqual(square);
  });

  it("faces right, and mirrors to face left with the tail in place", () => {
    const head = (mirrored: boolean) =>
      fireflyPixels({ frame: 0, lit: true, mirrored }).find((p) => p.color === FIREFLY_COLORS.head);
    expect(head(false)?.x).toBe(4);
    expect(head(true)?.x).toBe(-3);
  });

  it("moves the wings between frames and draws them at 65%", () => {
    const wings = (frame: number) =>
      fireflyPixels({ frame, lit: true, mirrored: false }).filter(
        (p) => p.color === FIREFLY_COLORS.wing,
      );
    expect(wings(0).every((p) => p.y === -1)).toBe(true);
    expect(wings(1).every((p) => p.y === 1)).toBe(true);
    expect(wings(0).every((p) => p.alpha === WING_ALPHA)).toBe(true);
  });
});

describe("atlas order", () => {
  it("gives the 4 states × 2 facings their own slots, before the halo", () => {
    const indices = allFireflyStates().map(fireflyFrame);
    expect(indices).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(HALO_FRAME).toBe(indices.length);
  });
});

describe("haloPixels", () => {
  const halo = haloPixels();

  it("is a #FFE95C glow of radius ~4.5 centred on the tail", () => {
    for (const p of halo) {
      expect(p.color).toBe(HALO.color);
      expect(Math.hypot(p.x - 0.5, p.y - 0.5)).toBeLessThanOrEqual(HALO.radius);
    }
  });

  it("fades from 0.6 at the tail to nothing at the edge", () => {
    const alphaAt = (x: number) => halo.find((p) => p.x === x && p.y === 0)?.alpha ?? 0;
    expect(alphaAt(0)).toBeLessThanOrEqual(HALO.alpha);
    expect(alphaAt(0)).toBeGreaterThan(0.5);
    expect(alphaAt(2)).toBeGreaterThan(alphaAt(4));
    expect(alphaAt(6)).toBe(0);
  });
});

describe("blink cycle", () => {
  /** Runs one firefly for `seconds` and records how long each phase lasted. */
  function record(seconds: number, seed = 7) {
    const rng = createRng(seed);
    const blink: Blink = { phase: "dark", elapsed: 0, duration: 0, second: false };
    const spans: { phase: BlinkPhase; length: number }[] = [];
    let current: { phase: BlinkPhase; length: number } | null = null;
    const step = 1 / 120;
    for (let t = 0; t < seconds; t += step) {
      advanceBlink(blink, step, rng);
      if (!current || current.phase !== blink.phase) {
        if (current) spans.push(current);
        current = { phase: blink.phase, length: 0 };
      }
      current.length += step;
    }
    return spans.slice(1); // the first span started mid-phase
  }

  const spans = record(600);
  const lengths = (phase: BlinkPhase) =>
    spans.filter((s) => s.phase === phase).map((s) => s.length);
  const tolerance = 1 / 60;

  it("glows up in ~250 ms, holds 300–700 ms and fades in ~400 ms", () => {
    for (const l of lengths("rise")) expect(Math.abs(l - BLINK.rise)).toBeLessThan(tolerance);
    for (const l of lengths("hold")) {
      expect(l).toBeGreaterThan(BLINK.hold[0] - tolerance);
      expect(l).toBeLessThan(BLINK.hold[1] + tolerance);
    }
    for (const l of lengths("fade")) expect(Math.abs(l - BLINK.fade)).toBeLessThan(tolerance);
  });

  it("stays dark 1–3 s between blinks", () => {
    for (const l of lengths("dark")) {
      expect(l).toBeGreaterThan(BLINK.dark[0] - tolerance);
      expect(l).toBeLessThan(BLINK.dark[1] + tolerance);
    }
  });

  it("double-blinks about 1 in 4 times", () => {
    const blinks = lengths("dark").length;
    const doubles = lengths("gap").length;
    expect(doubles / blinks).toBeGreaterThan(0.15);
    expect(doubles / blinks).toBeLessThan(0.35);
  });

  it("never blinks more than twice in a row", () => {
    let flashes = 0;
    for (const span of spans) {
      if (span.phase === "rise") flashes++;
      if (span.phase === "dark") flashes = 0;
      expect(flashes).toBeLessThanOrEqual(2);
    }
  });

  it("starts each firefly at a different point in the dark", () => {
    const rng = createRng(3);
    const starts = Array.from({ length: 20 }, () => createBlink(rng).duration);
    expect(new Set(starts).size).toBe(20);
  });

  it("rises, holds at full, fades, and is off in the dark", () => {
    const at = (phase: BlinkPhase, t: number) =>
      blinkGlow({ phase, elapsed: t, duration: 1, second: false });
    expect(at("rise", 0)).toBe(0);
    expect(at("rise", 0.5)).toBeCloseTo(0.5);
    expect(at("rise", 1)).toBe(1);
    expect(at("hold", 0.3)).toBe(1);
    expect(at("fade", 0.75)).toBeLessThan(at("fade", 0.25));
    expect(at("dark", 0.5)).toBe(0);
    expect(at("gap", 0.5)).toBe(0);
  });
});

describe("visibility by time of day", () => {
  const height = 3800;
  const day = darknessAt(0, height);
  const dusk = darknessAt(height * (450 / 950), height); // coral sunset
  const night = darknessAt(height, height);

  it("gets darker down the page", () => {
    expect(day).toBeLessThan(dusk);
    expect(dusk).toBeLessThan(night);
  });

  it("shows fireflies at half body and ×0.3 glow by day, full from dusk", () => {
    expect(fireflyBodyAlpha(day)).toBeCloseTo(0.5);
    expect(fireflyGlowFactor(day)).toBeCloseTo(0.3);
    expect(fireflyBodyAlpha(dusk)).toBeCloseTo(1);
    expect(fireflyGlowFactor(dusk)).toBeCloseTo(1);
    expect(fireflyGlowFactor(night)).toBeCloseTo(1);
  });

  it("dims butterflies to ×0.6 at night only", () => {
    expect(butterflyBrightness(day)).toBeCloseTo(1);
    expect(butterflyBrightness(night)).toBeCloseTo(0.6);
  });
});
