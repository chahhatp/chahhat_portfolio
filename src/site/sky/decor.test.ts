import { describe, expect, it } from "vitest";
import {
  STARS_FROM_Y,
  SUN,
  CLOUD_BAND,
  cloudX,
  generateClouds,
  generateStars,
  sliceOffset,
  starAlpha,
  sunY,
  type Star,
} from "./decor";

describe("generateStars", () => {
  const stars = generateStars(360);

  it("is deterministic for a width and seed", () => {
    expect(generateStars(360)).toEqual(stars);
  });

  it("keeps stars inside the night zone and the width", () => {
    for (const star of stars) {
      expect(star.y).toBeGreaterThanOrEqual(STARS_FROM_Y);
      expect(star.y).toBeLessThan(950);
      expect(star.x).toBeGreaterThanOrEqual(0);
      expect(star.x).toBeLessThan(360);
    }
  });

  it("is denser lower in the sky", () => {
    const upper = stars.filter((s) => s.y < 690).length;
    const lower = stars.length - upper;
    expect(lower).toBeGreaterThan(upper * 1.5);
  });

  it("includes a few bright + stars", () => {
    const bright = stars.filter((s) => s.bright).length;
    expect(bright).toBeGreaterThan(0);
    expect(bright).toBeLessThan(stars.length * 0.1);
  });
});

describe("generateClouds", () => {
  it("places clouds in the band above the name with puffs inside their box", () => {
    for (const cloud of generateClouds(360)) {
      expect(cloud.y).toBeGreaterThanOrEqual(CLOUD_BAND.top);
      expect(cloud.y).toBeLessThanOrEqual(CLOUD_BAND.bottom);
      for (const p of cloud.puffs) {
        expect(p.dx - p.r).toBeGreaterThanOrEqual(0);
        expect(p.dx + p.r).toBeLessThan(cloud.width);
        expect(p.dy + p.r).toBeLessThan(cloud.height);
      }
    }
  });
});

describe("cloudX", () => {
  const [cloud] = generateClouds(200);

  it("drifts right over time", () => {
    expect(cloudX(cloud, 1, 200)).toBeGreaterThan(cloudX(cloud, 0, 200));
  });

  it("wraps around so it always stays within one lane", () => {
    for (let t = 0; t < 2000; t += 37) {
      const x = cloudX(cloud, t, 200);
      expect(x).toBeGreaterThanOrEqual(-cloud.width);
      expect(x).toBeLessThan(200);
    }
  });
});

describe("sunY", () => {
  it("starts at the evening line and sinks slightly with scroll", () => {
    expect(sunY(0)).toBe(SUN.y);
    expect(sunY(1)).toBe(SUN.y + SUN.sink);
    expect(sunY(5)).toBe(SUN.y + SUN.sink);
  });
});

describe("starAlpha", () => {
  const star: Star = {
    x: 0,
    y: 900,
    color: "#FFFFFF",
    bright: false,
    twinkles: true,
    phase: 0,
    speed: 1,
  };

  it("is fully visible in the deep night when static", () => {
    expect(starAlpha(star, 0, false)).toBe(1);
  });

  it("is fainter where the sky is still light", () => {
    expect(starAlpha({ ...star, y: 440 }, 0, false)).toBeLessThan(starAlpha(star, 0, false));
  });

  it("twinkles between dim and bright over time", () => {
    const values = [0, 1, 2, 3, 4, 5].map((t) => starAlpha(star, t, true));
    expect(Math.max(...values) - Math.min(...values)).toBeGreaterThan(0.3);
    for (const v of values) expect(v).toBeGreaterThanOrEqual(0.2);
  });

  it("keeps steady stars steady", () => {
    const steady = { ...star, twinkles: false };
    expect(starAlpha(steady, 3, true)).toBe(starAlpha(steady, 0, true));
  });
});

describe("sliceOffset", () => {
  it("maps progress 0 → top and 1 → bottom of the sky", () => {
    expect(sliceOffset(0, 225)).toBe(0);
    expect(sliceOffset(1, 225)).toBe(950 - 225);
    expect(sliceOffset(0.5, 250)).toBe(350);
  });

  it("clamps progress and tall viewports", () => {
    expect(sliceOffset(-1, 225)).toBe(0);
    expect(sliceOffset(2, 225)).toBe(725);
    expect(sliceOffset(1, 1200)).toBe(0);
  });
});
