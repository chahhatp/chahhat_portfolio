import { describe, expect, it } from "vitest";
import { REFERENCE_ART_WIDTH } from "@/site/art/pixels";
import {
  BLADE_COLORS,
  CENTRES,
  FLOWERS_AT_REFERENCE,
  GRASS_ROWS,
  GRASS_TOP,
  LEAF,
  MEADOW_HEIGHT,
  PETALS,
  SOIL,
  SOIL_SPECKLE,
  STEM,
  flowerPerches,
  flowerSway,
  generateFlowers,
  headAnchor,
  headPixels,
  islandPixels,
  stemPixels,
  type Flower,
} from "./meadow";

const WIDTH = REFERENCE_ART_WIDTH;

describe("islandPixels", () => {
  const island = islandPixels(WIDTH);
  const allowed = new Set<string>([...GRASS_ROWS, ...BLADE_COLORS, SOIL, SOIL_SPECKLE]);

  it("is deterministic", () => {
    expect(islandPixels(WIDTH)).toEqual(island);
  });

  it("uses only the spec's grass and soil colours, inside the band", () => {
    for (const p of island) {
      expect(allowed.has(p.color)).toBe(true);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThan(MEADOW_HEIGHT);
    }
  });

  it("has a solid grass top across the whole width", () => {
    const top = new Set(island.filter((p) => p.y === GRASS_TOP).map((p) => p.x));
    expect(top.size).toBe(WIDTH);
  });

  it("has a ragged underside with dangling roots", () => {
    const lowest = new Map<number, number>();
    for (const p of island) {
      if (p.color === SOIL) lowest.set(p.x, Math.max(lowest.get(p.x) ?? 0, p.y));
    }
    expect(new Set(lowest.values()).size).toBeGreaterThan(4);
    const deepestSoil = Math.max(...lowest.values());
    expect(island.some((p) => p.color === SOIL_SPECKLE && p.y > deepestSoil)).toBe(true);
  });

  it("pokes grass blades 1–4 px above the grass", () => {
    const blades = island.filter((p) => p.y < GRASS_TOP);
    expect(blades.length).toBeGreaterThan(WIDTH / 2);
    for (const p of blades) expect(p.y).toBeGreaterThanOrEqual(GRASS_TOP - 4);
  });
});

describe("generateFlowers", () => {
  const flowers = generateFlowers(WIDTH);
  const byDepth = (d: number) => flowers.filter((f) => f.depth === d);
  const meanStem = (list: Flower[]) => list.reduce((sum, f) => sum + f.stemHeight, 0) / list.length;

  it("is deterministic", () => {
    expect(generateFlowers(WIDTH)).toEqual(flowers);
  });

  it("makes about 235 flowers at the reference width and fewer on phones", () => {
    expect(Math.abs(flowers.length - FLOWERS_AT_REFERENCE)).toBeLessThanOrEqual(2);
    expect(generateFlowers(130).length).toBeLessThan(flowers.length / 2);
  });

  it("orders flowers back to front, with the back layer densest and the front tallest", () => {
    expect(flowers.map((f) => f.depth)).toEqual([...flowers.map((f) => f.depth)].sort());
    expect(byDepth(0).length).toBeGreaterThan(byDepth(2).length);
    expect(meanStem(byDepth(2))).toBeGreaterThan(meanStem(byDepth(0)));
  });

  it("uses the spec's petal and centre colours", () => {
    for (const f of flowers) {
      expect(PETALS).toContain(f.petal);
      expect(CENTRES).toContain(f.centre);
    }
  });

  it("keeps every flower inside the band", () => {
    for (const f of flowers) {
      const { y } = headAnchor(f);
      for (const p of headPixels(f)) expect(y + p.y).toBeGreaterThanOrEqual(0);
    }
  });
});

describe("stemPixels", () => {
  const flower = generateFlowers(WIDTH).find((f) => f.leafRows.length > 0);

  it("draws a 1-px stem the flower's height with leaves beside it", () => {
    if (!flower) throw new Error("expected a flower with leaves");
    const pixels = stemPixels(flower);
    expect(pixels.filter((p) => p.color === STEM)).toHaveLength(flower.stemHeight);
    for (const leaf of pixels.filter((p) => p.color === LEAF)) {
      expect(Math.abs(leaf.x - flower.x)).toBe(1);
    }
  });

  it("meets the head: the anchor is the row above the stem top", () => {
    if (!flower) throw new Error("expected a flower");
    const top = Math.min(...stemPixels(flower).map((p) => p.y));
    expect(headAnchor(flower).y).toBe(top - 1);
  });
});

describe("headPixels", () => {
  const base = generateFlowers(WIDTH)[0];
  const sizes = (head: Flower["head"]) => {
    const pixels = headPixels({ ...base, head });
    const xs = pixels.map((p) => p.x);
    const ys = pixels.map((p) => p.y);
    return {
      count: pixels.length,
      width: Math.max(...xs) - Math.min(...xs) + 1,
      height: Math.max(...ys) - Math.min(...ys) + 1,
    };
  };

  it("draws a plus-daisy, a tulip cup and a big round bloom", () => {
    expect(sizes("daisy")).toMatchObject({ count: 5, width: 3, height: 3 });
    expect(sizes("tulip")).toMatchObject({ count: 11, width: 3, height: 4 });
    expect(sizes("bloom")).toMatchObject({ count: 21, width: 5, height: 5 });
  });

  it("sits on its anchor: bottom row 0, centred on x = 0", () => {
    for (const head of ["daisy", "tulip", "bloom"] as const) {
      const pixels = headPixels({ ...base, head });
      expect(Math.max(...pixels.map((p) => p.y))).toBe(0);
      expect(pixels.some((p) => p.x === 0 && p.y === 0)).toBe(true);
    }
  });
});

describe("flowerSway", () => {
  const flowers = generateFlowers(WIDTH);

  it("moves heads by at most 1 px", () => {
    for (let t = 0; t < 20; t += 0.37) {
      for (const f of flowers) expect(Math.abs(flowerSway(f, t, true))).toBeLessThanOrEqual(1);
    }
  });

  it("does not move flowers in sync", () => {
    const offsets = new Set(flowers.map((f) => flowerSway(f, 3, true)));
    expect(offsets.size).toBe(3);
  });

  it("holds still without animation", () => {
    for (const f of flowers) expect(flowerSway(f, 5, false)).toBe(0);
  });
});

describe("flowerPerches", () => {
  it("puts one perch just above each flower head", () => {
    const flowers = generateFlowers(WIDTH);
    const perches = flowerPerches(WIDTH);
    expect(perches).toHaveLength(flowers.length);
    perches.forEach((perch, i) => {
      const anchor = headAnchor(flowers[i]);
      const headTop = anchor.y + Math.min(...headPixels(flowers[i]).map((p) => p.y));
      expect(perch).toEqual({ x: anchor.x, y: headTop - 1 });
    });
  });
});
