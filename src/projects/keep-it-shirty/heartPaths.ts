/*
 * Paths copied from public/brand/heart-mark-*.svg (viewBox "30 60 380 290").
 * Geometry (spec §10): big lobe centred (160, 200) with R = 80, small loop
 * centred (292, 150) with R/φ ≈ 49.4, button R/φ³ ≈ 18.9, stroke R/φ⁴ ≈ 11.7.
 */
export const HEART_VIEWBOX = "30 60 380 290";
export const BIG_LOBE = "M110.7 263.0 A80 80 0 1 1 230.6 162.4";
export const THREAD =
  "M118.7 277.0 C 205 300, 322.1 212.0, 338.5 166.9 A49.4 49.4 0 1 0 261.6 189.0 C 296.3 216.1, 340 262, 392 274";
export const BUTTON = { cx: 110.7, cy: 263, r: 18.9 } as const;
export const STROKE = 11.7;
export const HOLES = [
  [-5, -5],
  [5, -5],
  [-5, 5],
  [5, 5],
] as const;
