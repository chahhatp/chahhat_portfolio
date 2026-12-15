import type { PosterSettings } from "./patterns/types";

export const MAX_SEED = 9999;
export const TITLE_LIMIT = 22;
export const DENSITY_MIN = 20;
export const DENSITY_MAX = 100;

export const DEFAULT_SETTINGS: PosterSettings = {
  pattern: "dots",
  palette: "garden",
  density: 60,
  seed: 42,
  title: "Golden hour",
};

/** 42 → "0042". */
export function formatSeed(seed: number): string {
  return String(seed).padStart(4, "0");
}

/** 42 → "poster-0042.png". */
export function fileName(seed: number): string {
  return `poster-${formatSeed(seed)}.png`;
}

/** "No. 0042 · Golden dots · Garden" from the seed and the shown labels. */
export function caption(seed: number, patternLabel: string, paletteLabel: string): string {
  return `No. ${formatSeed(seed)} · ${patternLabel} · ${paletteLabel}`;
}

/** A typed seed as a number, or null unless it is 1–4 digits. */
export function parseSeed(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d{1,4}$/.test(trimmed)) return null;
  return Number(trimmed);
}

/** A new seed that is never the current one. `random` returns [0, 1). */
export function nextSeed(current: number, random: () => number): number {
  const seed = Math.floor(random() * (MAX_SEED + 1));
  return seed === current ? (seed + 1) % (MAX_SEED + 1) : seed;
}

/** Characters used and whether the title has hit its limit. */
export function titleCount(title: string): { used: number; atLimit: boolean } {
  return { used: title.length, atLimit: title.length >= TITLE_LIMIT };
}
