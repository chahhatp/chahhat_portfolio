import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/rng";
import {
  ABOVE_MEADOW,
  NIGHT_FLOOR,
  PETAL_COLORS,
  PETAL_FRAMES,
  PETAL_SHAPES,
  allPetalSprites,
  clearPetals,
  createPetalPool,
  petalAlpha,
  petalFrame,
  petalX,
  spawnAttempts,
  spawnDensity,
  spawnPetals,
  stepPetals,
  type PetalView,
} from "./petals";

const PAGE = 4000;
const MEADOW_BOTTOM = 900;
/** The view just below the meadow, where petals are densest. */
const VIEW: PetalView = {
  top: 800,
  height: 800,
  width: 1440,
  pageHeight: PAGE,
  meadowBottom: MEADOW_BOTTOM,
};

describe("petal sprites", () => {
  it("has two frames of every shape in every spec colour, each 1–3 px", () => {
    const sprites = allPetalSprites();
    expect(sprites).toHaveLength(PETAL_SHAPES.length * PETAL_COLORS.length * PETAL_FRAMES);
    for (const sprite of sprites) {
      expect(sprite.length).toBeGreaterThanOrEqual(1);
      expect(sprite.length).toBeLessThanOrEqual(3);
    }
  });

  it("indexes the atlas by shape, colour and frame", () => {
    const sprites = allPetalSprites();
    const index = petalFrame({ shape: 2, color: 3, frame: 1 });
    expect(sprites[index].every((p) => p.color === PETAL_COLORS[3])).toBe(true);
    const indices = PETAL_SHAPES.flatMap((_, shape) =>
      PETAL_COLORS.flatMap((_, color) =>
        [0, 1].map((frame) => petalFrame({ shape, color, frame })),
      ),
    );
    expect(new Set(indices).size).toBe(sprites.length);
    expect(Math.max(...indices)).toBe(sprites.length - 1);
  });
});

describe("spawnDensity", () => {
  it("peaks just below the meadow and thins out towards night", () => {
    const peak = spawnDensity(MEADOW_BOTTOM, MEADOW_BOTTOM, PAGE);
    const evening = spawnDensity(PAGE / 2, MEADOW_BOTTOM, PAGE);
    const night = spawnDensity(PAGE, MEADOW_BOTTOM, PAGE);
    expect(peak).toBeCloseTo(1);
    expect(evening).toBeLessThan(peak);
    expect(night).toBeLessThan(evening);
  });

  it("never drops below the night floor, so a few petals still reach the garden", () => {
    expect(spawnDensity(PAGE, MEADOW_BOTTOM, PAGE)).toBeGreaterThanOrEqual(NIGHT_FLOOR);
  });

  it("is lower above the meadow than just below it", () => {
    expect(spawnDensity(100, MEADOW_BOTTOM, PAGE)).toBe(ABOVE_MEADOW);
  });
});

describe("spawnAttempts", () => {
  const average = (velocity: number) => {
    const rng = createRng(1);
    let total = 0;
    for (let i = 0; i < 600; i++) total += spawnAttempts(velocity, 1 / 60, rng);
    return total / 10; // per second
  };

  it("spawns nothing while the page is still", () => {
    expect(average(0)).toBe(0);
  });

  it("spawns more the faster you scroll, in either direction", () => {
    expect(average(1500)).toBeGreaterThan(average(300));
    expect(average(-1500)).toBeCloseTo(average(1500), 0);
  });

  it("caps very fast scrolling", () => {
    expect(average(50_000)).toBeCloseTo(average(3000), 0);
  });
});

describe("petal pool", () => {
  it("never grows and reuses retired slots", () => {
    const pool = createPetalPool(20);
    const rng = createRng(4);
    spawnPetals(pool, 500, VIEW, rng);
    expect(pool).toHaveLength(20);
    expect(pool.every((p) => p.active)).toBe(true);
    expect(spawnPetals(pool, 50, VIEW, rng)).toBe(0);

    pool[5].active = false;
    const slot = pool[5];
    expect(spawnPetals(pool, 50, VIEW, rng)).toBe(1);
    expect(pool[5]).toBe(slot);
    expect(slot.active).toBe(true);
  });

  it("spawns more just below the meadow than at night", () => {
    const count = (top: number) => {
      const pool = createPetalPool(1000);
      return spawnPetals(pool, 400, { ...VIEW, top }, createRng(9));
    };
    expect(count(MEADOW_BOTTOM)).toBeGreaterThan(count(PAGE - VIEW.height) * 3);
    expect(count(PAGE - VIEW.height)).toBeGreaterThan(0);
  });

  it("spawns inside the view", () => {
    const pool = createPetalPool(50);
    spawnPetals(pool, 200, VIEW, createRng(2));
    for (const p of pool.filter((p) => p.active)) {
      expect(p.y).toBeGreaterThanOrEqual(VIEW.top);
      expect(p.y).toBeLessThanOrEqual(VIEW.top + VIEW.height);
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(VIEW.width);
    }
  });
});

describe("stepPetals", () => {
  const onePetal = () => {
    const pool = createPetalPool(1);
    const rng = createRng(7);
    while (!pool[0].active) spawnPetals(pool, 1, VIEW, rng);
    return pool;
  };

  it("falls, sways sideways and flips frames", () => {
    const pool = onePetal();
    const p = pool[0];
    const startY = p.y;
    const xs = new Set<number>();
    const frames = new Set<number>();
    for (let i = 0; i < 120; i++) {
      stepPetals(pool, 1 / 60, VIEW);
      xs.add(Math.round(petalX(p)));
      frames.add(p.frame);
    }
    expect(p.y).toBeGreaterThan(startY);
    expect(xs.size).toBeGreaterThan(1);
    expect(frames.size).toBe(PETAL_FRAMES);
  });

  it("fades out at the end of its life, then retires", () => {
    const pool = onePetal();
    const p = pool[0];
    expect(petalAlpha(p)).toBe(1);
    p.age = p.life - 0.5;
    expect(petalAlpha(p)).toBeCloseTo(0.5);
    stepPetals(pool, 1, VIEW);
    expect(p.active).toBe(false);
  });

  it("retires petals that end up far below the view", () => {
    const pool = onePetal();
    pool[0].y = VIEW.top + VIEW.height * 3;
    stepPetals(pool, 0.01, VIEW);
    expect(pool[0].active).toBe(false);
  });

  it("clearPetals switches every petal off", () => {
    const pool = createPetalPool(10);
    spawnPetals(pool, 100, VIEW, createRng(3));
    clearPetals(pool);
    expect(pool.some((p) => p.active)).toBe(false);
  });
});
