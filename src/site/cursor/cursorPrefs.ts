/**
 * The "Normal cursor" choice (saved in localStorage) and the `?cursor=frog`
 * dev switch for option B. Pure: storage is passed in.
 */
import type { CursorStyle } from "./cursorSprites";

export const NORMAL_CURSOR_KEY = "pixel-garden:normal-cursor";
export type PrefStorage = Pick<Storage, "getItem" | "setItem">;

/** False when nothing is saved or storage is blocked (private mode, disabled cookies). */
export function readNormalCursor(storage: PrefStorage | undefined): boolean {
  try {
    return storage?.getItem(NORMAL_CURSOR_KEY) === "true";
  } catch {
    return false;
  }
}

/** Saves the choice; a blocked storage just means it isn't remembered. */
export function writeNormalCursor(storage: PrefStorage | undefined, normal: boolean) {
  try {
    storage?.setItem(NORMAL_CURSOR_KEY, String(normal));
  } catch {
    // Nothing to do: the choice still applies for this visit.
  }
}

/** `?cursor=frog` picks option B (one frog that changes); anything else is the default set. */
export function cursorStyleFromParam(value: string | null): CursorStyle {
  return value === "frog" ? "frog" : "classic";
}
