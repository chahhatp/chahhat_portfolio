import { pick, round2, scaleDensity } from "./math";
import type { PatternFn, Shape } from "./types";

const SEGMENTS = 48;

/**
 * Waves: evenly spaced sine lines across the box. The seed sets each line's
 * amplitude, wavelength, phase and colour; density sets how many lines.
 */
export const waves: PatternFn = ({ density, colors, box }, rng) => {
  const lines = Math.round(scaleDensity(density, 5, 22));
  const gap = box.height / (lines + 1);

  const shapes: Shape[] = [];
  for (let i = 1; i <= lines; i++) {
    const baseY = box.y + gap * i;
    const amplitude = gap * (0.2 + rng() * 0.9);
    const cycles = 1 + rng() * 3;
    const phase = rng() * Math.PI * 2;
    const points: string[] = [];
    for (let s = 0; s <= SEGMENTS; s++) {
      const t = s / SEGMENTS;
      const x = round2(box.x + t * box.width);
      const y = round2(baseY + Math.sin(t * cycles * Math.PI * 2 + phase) * amplitude);
      points.push(`${s === 0 ? "M" : "L"}${x} ${y}`);
    }
    shapes.push({
      kind: "path",
      d: points.join(" "),
      stroke: pick(rng, colors),
      strokeWidth: round2(gap * (0.15 + rng() * 0.25)),
    });
  }
  return shapes;
};
