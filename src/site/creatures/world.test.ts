import { describe, expect, it } from "vitest";
import {
  BUTTERFLY,
  POPULATION,
  RIPPLE_LIFE,
  createWorld,
  resizeWorld,
  stepWorld,
  type Butterfly,
  type World,
  type WorldInput,
} from "./world";

const WIDTH = 1440;
const HEIGHT = 3800;

function input(overrides: Partial<WorldInput> = {}): WorldInput {
  return {
    dt: 1 / 60,
    time: 0,
    viewTop: 0,
    viewHeight: HEIGHT,
    pointer: null,
    taps: [],
    scrollVelocity: 0,
    cards: [],
    perches: [],
    ...overrides,
  };
}

/** Runs `seconds` of simulation at 60 fps. */
function run(world: World, seconds: number, overrides: Partial<WorldInput> = {}) {
  for (let i = 0; i < seconds * 60; i++) {
    stepWorld(world, input({ time: i / 60, ...overrides }));
  }
}

/** A world with one butterfly parked at a known spot, landing disabled. */
function lone(x: number, y: number): { world: World; b: Butterfly } {
  const world = createWorld(WIDTH, HEIGHT, { butterflies: 1, fireflies: 0 });
  const b = world.butterflies[0];
  Object.assign(b, { x, y, vx: 0, vy: 0, homeY: y, nextLanding: Infinity });
  return { world, b };
}

const mean = (values: number[]) => values.reduce((a, b) => a + b, 0) / values.length;

describe("createWorld", () => {
  it("spawns the spec's population on desktop and phones", () => {
    const desktop = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    expect(desktop.butterflies).toHaveLength(150);
    expect(desktop.fireflies).toHaveLength(90);
    const phone = createWorld(390, 8000, POPULATION.phone);
    expect(phone.butterflies).toHaveLength(60);
    expect(phone.fireflies).toHaveLength(40);
  });

  it("is deterministic for a seed", () => {
    const a = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    const b = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    expect(a.butterflies.map((c) => [c.x, c.y])).toEqual(b.butterflies.map((c) => [c.x, c.y]));
  });

  it("keeps butterflies mostly in the day zone and fireflies mostly at night, with strays", () => {
    const world = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    const butterflyHomes = world.butterflies.map((c) => c.homeY);
    const fireflyHomes = world.fireflies.map((c) => c.homeY);
    expect(mean(butterflyHomes)).toBeLessThan(HEIGHT * 0.35);
    expect(mean(fireflyHomes)).toBeGreaterThan(HEIGHT * 0.65);
    expect(butterflyHomes.some((y) => y > HEIGHT * 0.6)).toBe(true);
    expect(fireflyHomes.some((y) => y < HEIGHT * 0.4)).toBe(true);
  });

  it("gives every creature its own seed and timing", () => {
    const world = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    expect(new Set(world.butterflies.map((b) => b.seed)).size).toBeGreaterThan(140);
    expect(new Set(world.butterflies.map((b) => b.flapInterval)).size).toBe(150);
  });
});

describe("stepWorld", () => {
  it("keeps everyone on the page over a long run", () => {
    const world = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    run(world, 20, { viewTop: 1000, viewHeight: 900 });
    for (const c of [...world.butterflies, ...world.fireflies]) {
      expect(c.x).toBeGreaterThanOrEqual(-20);
      expect(c.x).toBeLessThanOrEqual(WIDTH + 20);
      expect(c.y).toBeGreaterThanOrEqual(0);
      expect(c.y).toBeLessThanOrEqual(HEIGHT);
    }
  });

  it("makes butterflies flee the cursor and flap faster for a moment", () => {
    const { world, b } = lone(500, 500);
    const pointer = { x: 520, y: 500 };
    run(world, 0.3, { pointer });
    expect(b.x).toBeLessThan(470);
    expect(b.excited).toBeGreaterThan(0);

    run(world, BUTTERFLY.excitedFor + 0.5);
    expect(b.excited).toBe(0);
  });

  it("ignores a cursor outside the flee radius", () => {
    const { world, b } = lone(500, 500);
    run(world, 0.2, { pointer: { x: 500 + BUTTERFLY.fleeRadius + 40, y: 500 } });
    expect(b.excited).toBe(0);
  });

  it("makes fireflies flee too", () => {
    const world = createWorld(WIDTH, HEIGHT, { butterflies: 0, fireflies: 1 });
    const f = world.fireflies[0];
    Object.assign(f, { x: 500, y: 500, vx: 0, vy: 0, homeY: 500 });
    run(world, 0.3, { pointer: { x: 500, y: 530 } });
    expect(f.y).toBeLessThan(470);
    expect(f.excited).toBeGreaterThan(0);
  });

  it("scatters creatures around a tap and leaves a short-lived ripple", () => {
    const { world, b } = lone(600, 600);
    stepWorld(world, input({ taps: [{ x: 640, y: 600 }] }));
    expect(world.ripples).toHaveLength(1);
    run(world, 0.3);
    expect(b.x).toBeLessThan(600);
    run(world, RIPPLE_LIFE);
    expect(world.ripples).toHaveLength(0);
  });

  it("pushes visible creatures along with a fast scroll", () => {
    const calm = lone(500, 500);
    const flurry = lone(500, 500);
    run(calm.world, 0.3);
    run(flurry.world, 0.3, { scrollVelocity: 2500 });
    expect(flurry.b.y).toBeGreaterThan(calm.b.y + 5);
  });

  it("lands butterflies on a nearby perch for 1–3 s, then takes off", () => {
    const { world, b } = lone(500, 500);
    b.nextLanding = 0;
    const perch = { x: 520, y: 490 };
    run(world, 2, { perches: [perch] });
    expect(b.landed > 0 || (b.x === perch.x && b.y === perch.y)).toBe(true);
    run(world, 3.5, { perches: [] });
    expect(b.landed).toBe(0);
    expect(b.y).not.toBe(perch.y);
  });

  it("nudges creatures out of text cards", () => {
    const { world, b } = lone(300, 330);
    const card = { left: 200, top: 300, right: 800, bottom: 700 };
    run(world, 6, { cards: [card] });
    const inside = b.x > card.left && b.x < card.right && b.y > card.top && b.y < card.bottom;
    expect(inside).toBe(false);
  });

  it("wraps creatures that fly off one side back in from the other", () => {
    const { world, b } = lone(WIDTH + 15, 500);
    b.vx = 400;
    stepWorld(world, input({ dt: 0.05 }));
    expect(b.x).toBeLessThan(WIDTH / 2);
  });

  it("only moves creatures far off screen on a cheap timer", () => {
    const { world, b } = lone(500, 3500);
    stepWorld(world, input({ viewTop: 0, viewHeight: 800 }));
    expect(b.idle).toBeGreaterThan(0);
    run(world, 0.5, { viewTop: 0, viewHeight: 800 });
    expect(b.idle).toBeLessThan(0.25);
  });

  it("holds everything still while paused", () => {
    const world = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    const before = world.butterflies.map((c) => [c.x, c.y]);
    run(world, 1, { paused: true, pointer: { x: 100, y: 100 } });
    expect(world.butterflies.map((c) => [c.x, c.y])).toEqual(before);
  });
});

describe("resizeWorld", () => {
  it("keeps creatures at the same relative spot", () => {
    const world = createWorld(WIDTH, HEIGHT, POPULATION.desktop);
    const first = { ...world.butterflies[0] };
    resizeWorld(world, WIDTH / 2, HEIGHT * 2);
    expect(world.butterflies[0].x).toBeCloseTo(first.x / 2);
    expect(world.butterflies[0].y).toBeCloseTo(first.y * 2);
    expect(world.butterflies[0].homeY).toBeCloseTo(first.homeY * 2);
  });
});
