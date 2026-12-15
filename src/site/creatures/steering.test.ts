import { describe, expect, it } from "vitest";
import {
  approach,
  cardForce,
  edgeForce,
  fleeForce,
  homeForce,
  limit,
  nearestWithin,
  overAny,
  perpendicular,
  wanderDirection,
  wrapX,
} from "./steering";

describe("fleeForce", () => {
  const threat = { x: 100, y: 100 };

  it("points straight away from the threat", () => {
    const right = fleeForce({ x: 130, y: 100 }, threat, 140, 300);
    expect(right.x).toBeGreaterThan(0);
    expect(right.y).toBeCloseTo(0);

    const upLeft = fleeForce({ x: 90, y: 90 }, threat, 140, 300);
    expect(upLeft.x).toBeLessThan(0);
    expect(upLeft.y).toBeLessThan(0);
    expect(upLeft.x).toBeCloseTo(upLeft.y);
  });

  it("is strongest close up and zero at or beyond the radius", () => {
    const near = fleeForce({ x: 110, y: 100 }, threat, 140, 300);
    const far = fleeForce({ x: 200, y: 100 }, threat, 140, 300);
    expect(near.x).toBeGreaterThan(far.x);
    expect(fleeForce({ x: 240, y: 100 }, threat, 140, 300)).toEqual({ x: 0, y: 0 });
    expect(fleeForce({ x: 400, y: 100 }, threat, 140, 300)).toEqual({ x: 0, y: 0 });
  });

  it("never exceeds the strength and pushes up when exactly on the threat", () => {
    expect(
      Math.hypot(...Object.values(fleeForce({ x: 101, y: 100 }, threat, 140, 300))),
    ).toBeLessThanOrEqual(300);
    expect(fleeForce(threat, threat, 140, 300)).toEqual({ x: 0, y: -300 });
  });
});

describe("wrapX", () => {
  it("leaves positions on the page alone", () => {
    expect(wrapX(0, 1000)).toBe(0);
    expect(wrapX(640, 1000)).toBe(640);
  });

  it("re-enters from the left after leaving on the right, and vice versa", () => {
    expect(wrapX(1010, 1000)).toBe(10);
    expect(wrapX(-10, 1000)).toBe(990);
  });

  it("waits for the margin so sprites leave the screen fully", () => {
    expect(wrapX(1015, 1000, 20)).toBe(1015);
    expect(wrapX(1025, 1000, 20)).toBe(-15);
    expect(wrapX(-25, 1000, 20)).toBe(1015);
  });

  it("handles jumps of more than one page width", () => {
    expect(wrapX(2500, 1000)).toBe(500);
    expect(wrapX(-2500, 1000)).toBe(500);
  });
});

describe("edgeForce", () => {
  it("pushes down near the top, up near the bottom, nothing in between", () => {
    expect(edgeForce(10, 3000, 120, 60)).toBeGreaterThan(0);
    expect(edgeForce(2990, 3000, 120, 60)).toBeLessThan(0);
    expect(edgeForce(1500, 3000, 120, 60)).toBe(0);
  });

  it("grows towards the edge", () => {
    expect(edgeForce(0, 3000, 120, 60)).toBe(60);
    expect(edgeForce(60, 3000, 120, 60)).toBe(30);
  });
});

describe("homeForce", () => {
  it("pulls back towards home only once outside the band", () => {
    expect(homeForce(1050, 1000, 100, 20)).toBe(0);
    expect(homeForce(1300, 1000, 100, 20)).toBeLessThan(0);
    expect(homeForce(700, 1000, 100, 20)).toBeGreaterThan(0);
    expect(homeForce(5000, 1000, 100, 20)).toBe(-20);
  });
});

describe("cards", () => {
  const card = { left: 100, top: 100, right: 500, bottom: 300 };

  it("knows when a point is over a card", () => {
    expect(overAny([card], { x: 200, y: 200 })).toBe(true);
    expect(overAny([card], { x: 50, y: 200 })).toBe(false);
  });

  it("pushes out through the nearest edge", () => {
    expect(cardForce({ x: 110, y: 200 }, [card], 24, 40).x).toBeLessThan(0);
    expect(cardForce({ x: 300, y: 290 }, [card], 24, 40).y).toBeGreaterThan(0);
    expect(cardForce({ x: 300, y: 90 }, [card], 24, 40).y).toBeLessThan(0);
  });

  it("leaves creatures well away from cards alone", () => {
    expect(cardForce({ x: 700, y: 700 }, [card], 24, 40)).toEqual({ x: 0, y: 0 });
  });
});

describe("vector helpers", () => {
  it("wanderDirection is a smooth unit vector that differs per seed", () => {
    const a = wanderDirection(1, 0.3, 4);
    expect(Math.hypot(a.x, a.y)).toBeCloseTo(1);
    const b = wanderDirection(1.01, 0.3, 4);
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(0.1);
    expect(wanderDirection(1, 0.3, 5)).not.toEqual(a);
  });

  it("perpendicular turns 90° either way", () => {
    expect(perpendicular({ x: 1, y: 0 }, 1)).toEqual({ x: -0, y: 1 });
    expect(perpendicular({ x: 1, y: 0 }, -1)).toEqual({ x: 0, y: -1 });
  });

  it("approach eases towards the target without overshooting", () => {
    const v = approach({ x: 0, y: 0 }, { x: 100, y: 0 }, 2, 0.1);
    expect(v.x).toBeGreaterThan(0);
    expect(v.x).toBeLessThan(100);
    expect(approach({ x: 0, y: 0 }, { x: 100, y: 0 }, 2, 100).x).toBeCloseTo(100);
  });

  it("limit caps the length and keeps the direction", () => {
    const v = limit({ x: 300, y: 400 }, 50);
    expect(Math.hypot(v.x, v.y)).toBeCloseTo(50);
    expect(v.x / v.y).toBeCloseTo(0.75);
    expect(limit({ x: 3, y: 4 }, 50)).toEqual({ x: 3, y: 4 });
  });

  it("nearestWithin finds the closest point in reach", () => {
    const points = [
      { x: 0, y: 50 },
      { x: 0, y: 20 },
      { x: 0, y: 500 },
    ];
    expect(nearestWithin(points, { x: 0, y: 0 }, 70)).toEqual({ x: 0, y: 20 });
    expect(nearestWithin(points, { x: 0, y: 200 }, 70)).toBeNull();
  });
});
