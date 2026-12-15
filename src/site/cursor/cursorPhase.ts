/** Which cursor the sky calls for at the pointer's spot on the page (spec §7). Pure. */
import { clamp01 } from "@/site/art/pixels";

export type CursorPhase = "day" | "evening" | "night";
export const CURSOR_PHASES: readonly CursorPhase[] = ["day", "evening", "night"];

/** Day below 30% of the page height, night above 65%, evening between. */
export const EVENING_FROM = 0.3;
export const NIGHT_AFTER = 0.65;

export function cursorPhase(progress: number): CursorPhase {
  if (progress < EVENING_FROM) return "day";
  if (progress > NIGHT_AFTER) return "night";
  return "evening";
}

/** The pointer's position down the page, 0 (top) to 1 (bottom). */
export function pointerPageProgress(pageY: number, pageHeight: number): number {
  if (pageHeight <= 0) return 0;
  return clamp01(pageY / pageHeight);
}
