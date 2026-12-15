/**
 * Rootine's palette and glass recipe (spec §10, plant-app). The same values live as
 * CSS variables on `.theme-rootine` / `.glass-light` in index.css; this file feeds the
 * SVG leaf art, the swatches on the page and the contrast tests.
 */
export const palette = {
  moss: "#2F4A2A",
  leaf: "#3F6B33",
  fern: "#5E8C4A",
  sage: "#A9C49A",
  bark: "#2A1D12",
  soil: "#6B4A2F",
  clay: "#B9835A",
  linen: "#F4EFE3",
} as const;

export type Swatch = keyof typeof palette;

/** The page ground under the leaves. */
export const ground = "#1C2618";

/** Text colours picked so they pass 4.5:1 on their glass over every leaf. */
export const text = {
  /** Secondary text on dark glass (`--muted-foreground`). */
  mutedOnDark: "#DDD6C6",
  /** Secondary text on light glass. */
  mutedOnLight: "#4F3D2E",
  /** Error text on light glass. */
  errorOnLight: "#8A2416",
} as const;

export const glass = {
  dark: { tint: ground, alpha: 0.5 },
  light: { tint: palette.linen, alpha: 0.78 },
} as const;

/**
 * Page leaves are drawn at half strength: headings and eyebrows sit on the page
 * itself, and at this opacity they still pass 4.5:1 over the brightest leaf (clay).
 */
export const pageLeafOpacity = 0.5;

/** Leaf colours that sit behind dark glass on the page. */
export const pageLeaves = [palette.moss, palette.fern, palette.soil, palette.clay] as const;

/** Colours that sit behind light glass inside the phone. */
export const phoneLeaves = [palette.leaf, palette.moss, palette.fern, palette.clay] as const;
