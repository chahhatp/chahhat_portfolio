import type { Box } from "./patterns/types";

/** The golden ratio φ. */
export const PHI = (1 + Math.sqrt(5)) / 2;

/** Poster size in SVG units: A-paper ratio 1 : √2. */
export const POSTER_WIDTH = 1000;
export const POSTER_HEIGHT = Math.round(POSTER_WIDTH * Math.SQRT2);

const MARGIN = 80;

/** Where the pattern draws: the poster minus margins and the title band. */
export const ART_BOX: Box = {
  x: MARGIN,
  y: MARGIN,
  width: POSTER_WIDTH - MARGIN * 2,
  height: 1000,
};

/** Title and caption baselines, shared by the SVG and the PNG export. */
export const TEXT_LAYOUT = {
  x: MARGIN,
  titleY: POSTER_HEIGHT - 150,
  titleSize: 84,
  captionY: POSTER_HEIGHT - 95,
  captionSize: 26,
} as const;

/** Golden-ratio guide lines: each edge divided at 1/φ from both sides. */
export function goldenGuides(width: number, height: number) {
  const major = 1 / PHI;
  return {
    vertical: [width * (1 - major), width * major],
    horizontal: [height * (1 - major), height * major],
  };
}
