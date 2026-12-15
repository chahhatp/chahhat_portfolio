import { describe, expect, it } from "vitest";
import { REFERENCE_ART_WIDTH } from "@/site/art/pixels";
import {
  GARDEN_HEIGHT,
  GROUND,
  GROUND_TEXTURE,
  GROUND_TOP,
  HALO_LEVELS,
  MAX_PLANT_SWAY,
  MUSHROOMS_AT_REFERENCE,
  MUSHROOM_KINDS,
  MUSHROOM_STEM,
  PLANTS_AT_REFERENCE,
  PLANT_COLORS,
  PLANT_HEIGHT,
  capCentre,
  generateMushrooms,
  generatePlants,
  groundPixels,
  haloLevel,
  haloPixels,
  mushroomPixels,
  plantPixels,
  plantSway,
  type Mushroom,
} from "./garden";

const WIDTH = REFERENCE_ART_WIDTH;

describe("groundPixels", () => {
  const ground = groundPixels(WIDTH);

  it("fills every ground row with the two ground colours", () => {
    expect(ground).toHaveLength(WIDTH * (GARDEN_HEIGHT - GROUND_TOP));
    const colours = new Set(ground.map((p) => p.color));
    expect(colours).toEqual(new Set([GROUND, GROUND_TEXTURE]));
  });

  it("keeps the texture a minority", () => {
    const textured = ground.filter((p) => p.color === GROUND_TEXTURE).length;
    expect(textured).toBeGreaterThan(0);
    expect(textured).toBeLessThan(ground.length / 2);
  });
});

describe("generatePlants", () => {
  const plants = generatePlants(WIDTH);

  it("is deterministic", () => {
    expect(generatePlants(WIDTH)).toEqual(plants);
  });

  it("makes about 170 plants at the reference width and fewer on phones", () => {
    expect(plants).toHaveLength(PLANTS_AT_REFERENCE);
    expect(generatePlants(130).length).toBeLessThan(PLANTS_AT_REFERENCE / 2);
  });

  it("keeps heights, colours and sway within the spec", () => {
    for (const p of plants) {
      expect(p.height).toBeGreaterThanOrEqual(PLANT_HEIGHT.min);
      expect(p.height).toBeLessThanOrEqual(PLANT_HEIGHT.max);
      expect(PLANT_COLORS).toContain(p.color);
      expect(p.sway).toBeGreaterThanOrEqual(1);
      expect(p.sway).toBeLessThanOrEqual(MAX_PLANT_SWAY);
    }
  });

  it("puts leaves every 4–6 px", () => {
    for (const p of plants) {
      for (let i = 1; i < p.leafRows.length; i++) {
        const gap = p.leafRows[i] - p.leafRows[i - 1];
        expect(gap).toBeGreaterThanOrEqual(4);
        expect(gap).toBeLessThanOrEqual(6);
      }
    }
  });

  it("is sorted tallest first so short plants draw in front", () => {
    const heights = plants.map((p) => p.height);
    expect(heights).toEqual([...heights].sort((a, b) => b - a));
  });
});

describe("plantPixels", () => {
  const plants = generatePlants(WIDTH);

  it("draws an unbroken stem from the ground to the plant's height", () => {
    for (const plant of plants) {
      for (const shift of [-plant.sway, 0, plant.sway]) {
        const pixels = plantPixels(plant, shift);
        const rows = new Set(pixels.map((p) => p.y));
        for (let row = 1; row <= plant.height; row++) expect(rows.has(-row)).toBe(true);
        expect(Math.min(...pixels.map((p) => p.y))).toBe(-plant.height);
        expect(Math.max(...pixels.map((p) => p.y))).toBe(-1);
      }
    }
  });

  it("keeps the base planted and moves the tip by the shift", () => {
    const plant = plants[0];
    const base = (shift: number) => plantPixels(plant, shift).find((p) => p.y === -1)?.x;
    expect(base(-plant.sway)).toBe(base(plant.sway));
    const tip = (shift: number) =>
      plantPixels(plant, shift)
        .filter((p) => p.y === -plant.height)
        .map((p) => p.x);
    expect(tip(plant.sway)).toContain(plant.bend + plant.sway);
  });
});

describe("plantSway", () => {
  const plants = generatePlants(WIDTH);

  it("stays within each plant's own range and holds still without animation", () => {
    for (let t = 0; t < 30; t += 0.7) {
      for (const p of plants) expect(Math.abs(plantSway(p, t, true))).toBeLessThanOrEqual(p.sway);
    }
    for (const p of plants) expect(plantSway(p, 12, false)).toBe(0);
  });
});

describe("generateMushrooms", () => {
  const mushrooms = generateMushrooms(WIDTH);

  it("makes about 10, spread along the ground in order", () => {
    expect(mushrooms).toHaveLength(MUSHROOMS_AT_REFERENCE);
    const xs = mushrooms.map((m) => m.x);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    expect(xs[0]).toBeGreaterThanOrEqual(0);
    expect(xs[xs.length - 1]).toBeLessThan(WIDTH);
  });

  it("mixes plain and glowing caps, and still has some on a phone", () => {
    const glowing = mushrooms.filter((m) => MUSHROOM_KINDS[m.kind].glows).length;
    expect(glowing).toBeGreaterThanOrEqual(2);
    expect(glowing).toBeLessThan(mushrooms.length);
    expect(generateMushrooms(130).length).toBeGreaterThanOrEqual(5);
  });
});

describe("mushroomPixels", () => {
  const sample = (kind: Mushroom["kind"], size: number): Mushroom => ({
    x: 0,
    size,
    kind,
    dotSeed: 42,
    phase: 0,
    speed: 1,
  });

  it.each([0, 1, 2, 3])("draws a stem and a dome cap above the anchor (size %i)", (size) => {
    const pixels = mushroomPixels(sample("red", size));
    expect(pixels.some((p) => p.color === MUSHROOM_STEM && p.y === -1)).toBe(true);
    for (const p of pixels) expect(p.y).toBeLessThan(0);
    const rowWidth = (y: number) => pixels.filter((p) => p.y === y).length;
    const rows = [...new Set(pixels.map((p) => p.y))];
    const top = Math.min(...rows);
    expect(rowWidth(top)).toBeLessThan(Math.max(...rows.map(rowWidth)));
  });

  it.each([0, 1, 2, 3])("spots red and orange caps with their dot colour (size %i)", (size) => {
    for (const kind of ["red", "orange"] as const) {
      const dots = MUSHROOM_KINDS[kind].dots;
      expect(mushroomPixels(sample(kind, size)).some((p) => p.color === dots)).toBe(true);
    }
  });

  it("leaves glowing caps plain", () => {
    const colours = new Set(mushroomPixels(sample("teal", 3)).map((p) => p.color));
    expect(colours).toEqual(new Set([MUSHROOM_STEM, MUSHROOM_KINDS.teal.cap]));
  });
});

describe("haloPixels", () => {
  const glowing: Mushroom = { x: 0, size: 2, kind: "violet", dotSeed: 1, phase: 0, speed: 1 };

  it("is empty for plain caps", () => {
    expect(haloPixels({ ...glowing, kind: "red" }, HALO_LEVELS - 1)).toEqual([]);
  });

  it("is a translucent glow in the cap colour around the cap, stronger at higher levels", () => {
    const counts = Array.from({ length: HALO_LEVELS }, (_, l) => haloPixels(glowing, l).length);
    for (let l = 1; l < HALO_LEVELS; l++) expect(counts[l]).toBeGreaterThan(counts[l - 1]);

    const centre = capCentre(glowing);
    for (const p of haloPixels(glowing, HALO_LEVELS - 1)) {
      expect(p.color).toBe(MUSHROOM_KINDS.violet.cap);
      expect(p.alpha).toBeLessThan(1);
      expect(Math.hypot(p.x - centre.x, p.y - centre.y)).toBeLessThan(12);
    }
  });
});

describe("haloLevel", () => {
  const m: Mushroom = { x: 0, size: 1, kind: "teal", dotSeed: 1, phase: 0.4, speed: 1 };

  it("pulses through every level and rests in the middle without animation", () => {
    const levels = new Set<number>();
    for (let t = 0; t < 10; t += 0.05) levels.add(haloLevel(m, t, true));
    expect(levels).toEqual(new Set(Array.from({ length: HALO_LEVELS }, (_, i) => i)));
    expect(haloLevel(m, 3, false)).toBe(Math.round((HALO_LEVELS - 1) / 2));
  });
});
