/**
 * A true/false preference in localStorage. Pure: storage is passed in, and a
 * blocked storage (private mode, disabled cookies) never throws.
 */

export type FlagStorage = Pick<Storage, "getItem" | "setItem">;

/** False when nothing is saved or storage is blocked. */
export function readFlag(storage: FlagStorage | undefined, key: string): boolean {
  try {
    return storage?.getItem(key) === "true";
  } catch {
    return false;
  }
}

/** Saves the flag; blocked storage only means it isn't remembered next visit. */
export function writeFlag(storage: FlagStorage | undefined, key: string, value: boolean) {
  try {
    storage?.setItem(key, String(value));
  } catch {
    // The value still applies for this visit.
  }
}
