import type { PaletteId } from "./patterns/types";

/**
 * Poster palettes (art colours, so hex is allowed here). Shirty and Rootine
 * use the brand colours from spec §10; Garden uses the home page's butterfly
 * and night colours; Mono is the studio's own ink, greys and signal blue.
 */
export interface Palette {
  /** Poster ground. */
  readonly background: string;
  /** Title and caption colour, readable on the ground. */
  readonly text: string;
  /** Colours the pattern draws with. */
  readonly colors: readonly string[];
}

export const PALETTES: Record<PaletteId, Palette> = {
  garden: {
    background: "#1E2340",
    text: "#FFFFFF",
    colors: ["#FF8C42", "#FFD23F", "#FFD1E8", "#FF6FB5", "#BDE4FF", "#F28C3B"],
  },
  shirty: {
    background: "#0E3A29",
    text: "#FFF3ED",
    colors: ["#E0007A", "#F25BAD", "#FF6214", "#F79ACD", "#FFF3ED"],
  },
  rootine: {
    background: "#1C2618",
    text: "#F4EFE3",
    colors: ["#5E8C4A", "#A9C49A", "#B9835A", "#F4EFE3", "#3F6B33"],
  },
  mono: {
    background: "#F4F1EA",
    text: "#161616",
    colors: ["#161616", "#55524A", "#9A968C", "#2D4BFF"],
  },
};

export const PALETTE_IDS = Object.keys(PALETTES) as PaletteId[];
