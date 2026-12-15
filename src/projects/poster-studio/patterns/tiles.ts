import { pick, round2, scaleDensity } from "./math";
import type { PatternFn, Shape } from "./types";

/** The four corners a quarter circle can grow from, as unit directions. */
const CORNERS = [
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
] as const;

/** A filled quarter circle of radius `size` with its centre at (cx, cy). */
function quarter(cx: number, cy: number, dx: number, dy: number, size: number): string {
  const sweep = dx * dy > 0 ? 1 : 0;
  const s = round2(size);
  return `M${round2(cx)} ${round2(cy)} L${round2(cx + dx * size)} ${round2(cy)} A${s} ${s} 0 0 ${sweep} ${round2(cx)} ${round2(cy + dy * size)} Z`;
}

/**
 * Tiles: a square grid where each cell holds one quarter circle, turned to
 * one of four corners. The seed picks corner and colour; density sets the grid.
 */
export const tiles: PatternFn = ({ density, colors, box }, rng) => {
  const columns = Math.round(scaleDensity(density, 3, 12));
  const size = box.width / columns;
  const rows = Math.floor(box.height / size);
  const top = box.y + (box.height - rows * size) / 2;

  const shapes: Shape[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const [dx, dy] = pick(rng, CORNERS);
      const x = box.x + col * size + (dx > 0 ? 0 : size);
      const y = top + row * size + (dy > 0 ? 0 : size);
      shapes.push({ kind: "path", d: quarter(x, y, dx, dy, size), fill: pick(rng, colors) });
    }
  }
  return shapes;
};
