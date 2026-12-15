/**
 * The "Normal cursor" choice (saved in localStorage) and the `?cursor=frog`
 * dev switch for option B. Pure: storage is passed in.
 */
import { readFlag, writeFlag, type FlagStorage } from "@/lib/storageFlag";
import type { CursorStyle } from "./cursorSprites";

export const NORMAL_CURSOR_KEY = "pixel-garden:normal-cursor";
export type PrefStorage = FlagStorage;

/** False when nothing is saved or storage is blocked (private mode, disabled cookies). */
export function readNormalCursor(storage: PrefStorage | undefined): boolean {
  return readFlag(storage, NORMAL_CURSOR_KEY);
}

/** Saves the choice; a blocked storage just means it isn't remembered. */
export function writeNormalCursor(storage: PrefStorage | undefined, normal: boolean) {
  writeFlag(storage, NORMAL_CURSOR_KEY, normal);
}

/** `?cursor=frog` picks option B (one frog that changes); anything else is the default set. */
export function cursorStyleFromParam(value: string | null): CursorStyle {
  return value === "frog" ? "frog" : "classic";
}
