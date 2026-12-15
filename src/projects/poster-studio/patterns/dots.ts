import { pick, round2, scaleDensity } from "./math";
import type { PatternFn, Shape } from "./types";

/** 137.5°: the angle between seeds in a sunflower head. */
export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/**
 * Golden dots: a sunflower spiral (Vogel's model). Dot n sits at angle
 * n × 137.5° and radius ∝ √n, so the dots fill a disc evenly. The seed
 * varies each dot's size and colour.
 */
export const dots: PatternFn = ({ density, colors, box }, rng) => {
  const count = Math.round(scaleDensity(density, 60, 420));
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  const radius = Math.min(box.width, box.height) * 0.46;
  const spacing = radius / Math.sqrt(count);
  const turn = rng() * Math.PI * 2;

  const shapes: Shape[] = [];
  for (let n = 1; n <= count; n++) {
    const angle = n * GOLDEN_ANGLE + turn;
    const distance = spacing * Math.sqrt(n);
    shapes.push({
      kind: "circle",
      cx: round2(cx + Math.cos(angle) * distance),
      cy: round2(cy + Math.sin(angle) * distance),
      r: round2(spacing * (0.12 + rng() * 0.3)),
      fill: pick(rng, colors),
    });
  }
  return shapes;
};
