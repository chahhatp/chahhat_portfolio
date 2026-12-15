import type { Rng } from "@/lib/rng";

/** Rounds to 2 decimals so the SVG stays small and shapes compare exactly. */
export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/** Picks one item with the generator. */
export function pick<T>(rng: Rng, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

/** Maps density 20–100 onto [min, max], clamped. */
export function scaleDensity(density: number, min: number, max: number): number {
  const t = (Math.min(100, Math.max(20, density)) - 20) / 80;
  return min + t * (max - min);
}
