/**
 * Steering behaviours for the creatures (spec §4b). Pure 2-D vector maths in
 * page px: no DOM, no React, no state.
 */
import { valueNoise } from "@/site/art/pixels";

export interface Vec {
  readonly x: number;
  readonly y: number;
}

/** An axis-aligned box in page px (e.g. a text card). */
export interface Rect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export const ZERO: Vec = { x: 0, y: 0 };

/**
 * Wander direction: a unit vector whose heading drifts smoothly with noise.
 * `rate` is how fast it turns; each `seed` gets its own path.
 */
export function wanderDirection(time: number, rate: number, seed: number): Vec {
  // Per-seed offset so the noise's preferred headings differ and nobody drifts in sync.
  const heading = valueNoise(time * rate, seed * 7.31, 1, 1, seed) * Math.PI * 4 + seed * 2.399;
  return { x: Math.cos(heading), y: Math.sin(heading) };
}

/**
 * Push away from a threat (the cursor or a tap) within `radius`: strongest
 * close up, zero at the edge and beyond. A threat exactly on top pushes up.
 */
export function fleeForce(position: Vec, threat: Vec, radius: number, strength: number): Vec {
  const dx = position.x - threat.x;
  const dy = position.y - threat.y;
  const distance = Math.hypot(dx, dy);
  if (distance >= radius) return ZERO;
  const push = strength * (1 - distance / radius);
  if (distance === 0) return { x: 0, y: -push };
  return { x: (dx / distance) * push, y: (dy / distance) * push };
}

/** A sideways kick: `v` turned 90° (to the left when `side` > 0, right when < 0). */
export function perpendicular(v: Vec, side: number): Vec {
  return side >= 0 ? { x: -v.y, y: v.x } : { x: v.y, y: -v.x };
}

/**
 * Wraps x around the page: leaving past one edge (plus `margin`, so a sprite
 * is fully off screen) re-enters from the other.
 */
export function wrapX(x: number, width: number, margin = 0): number {
  const span = width + margin * 2;
  if (span <= 0) return x;
  return ((((x + margin) % span) + span) % span) - margin;
}

/**
 * Soft walls at the top and bottom of the page: no force in the middle,
 * rising to `strength` at the edge itself over a `zone` px band.
 */
export function edgeForce(y: number, height: number, zone: number, strength: number): number {
  if (y < zone) return strength * (1 - Math.max(0, y) / zone);
  if (y > height - zone) return -strength * (1 - Math.max(0, height - y) / zone);
  return 0;
}

/** Gentle pull back towards a creature's home band, growing with distance. */
export function homeForce(y: number, homeY: number, band: number, strength: number): number {
  const off = y - homeY;
  if (Math.abs(off) <= band) return 0;
  return -Math.sign(off) * strength * Math.min(1, (Math.abs(off) - band) / band);
}

export function contains(rect: Rect, point: Vec, margin = 0): boolean {
  return (
    point.x >= rect.left - margin &&
    point.x <= rect.right + margin &&
    point.y >= rect.top - margin &&
    point.y <= rect.bottom + margin
  );
}

/** True when the point is over any of the rects. */
export function overAny(rects: readonly Rect[], point: Vec): boolean {
  return rects.some((rect) => contains(rect, point));
}

/**
 * Gentle push out of cards: inside a card (or within `margin` of it), push
 * towards the nearest edge, harder the deeper in.
 */
export function cardForce(
  position: Vec,
  rects: readonly Rect[],
  margin: number,
  strength: number,
): Vec {
  let x = 0;
  let y = 0;
  for (const rect of rects) {
    if (!contains(rect, position, margin)) continue;
    const exits = [
      { d: position.x - (rect.left - margin), x: -1, y: 0 },
      { d: rect.right + margin - position.x, x: 1, y: 0 },
      { d: position.y - (rect.top - margin), x: 0, y: -1 },
      { d: rect.bottom + margin - position.y, x: 0, y: 1 },
    ];
    const nearest = exits.reduce((a, b) => (b.d < a.d ? b : a));
    const depth = Math.min(1, nearest.d / Math.max(1, margin));
    x += nearest.x * strength * (0.25 + 0.75 * depth);
    y += nearest.y * strength * (0.25 + 0.75 * depth);
  }
  return { x, y };
}

/** Moves velocity towards `target` at `rate` per second (exponential ease). */
export function approach(velocity: Vec, target: Vec, rate: number, dt: number): Vec {
  const t = 1 - Math.exp(-rate * dt);
  return {
    x: velocity.x + (target.x - velocity.x) * t,
    y: velocity.y + (target.y - velocity.y) * t,
  };
}

/** Caps a vector's length. */
export function limit(v: Vec, max: number): Vec {
  const length = Math.hypot(v.x, v.y);
  if (length <= max || length === 0) return v;
  return { x: (v.x / length) * max, y: (v.y / length) * max };
}

/** The point in `points` closest to `from` within `radius`, or null. */
export function nearestWithin(points: readonly Vec[], from: Vec, radius: number): Vec | null {
  let best: Vec | null = null;
  let bestDistance = radius;
  for (const p of points) {
    const d = Math.hypot(p.x - from.x, p.y - from.y);
    if (d < bestDistance) {
      best = p;
      bestDistance = d;
    }
  }
  return best;
}
