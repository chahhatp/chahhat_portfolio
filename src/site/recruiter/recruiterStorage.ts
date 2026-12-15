/**
 * Recruiter mode (spec §2a): saved in localStorage, and switched on by
 * `?mode=recruiter` so a link in a job application opens straight into it.
 * Pure: storage is passed in.
 */

export const RECRUITER_KEY = "pixel-garden:recruiter-mode";
export const MODE_PARAM = "mode";
export const RECRUITER_PARAM_VALUE = "recruiter";

export type ModeStorage = Pick<Storage, "getItem" | "setItem">;

/** False when nothing is saved or storage is blocked. */
export function readRecruiterMode(storage: ModeStorage | undefined): boolean {
  try {
    return storage?.getItem(RECRUITER_KEY) === "true";
  } catch {
    return false;
  }
}

/** Saves the mode; blocked storage only means it isn't remembered next visit. */
export function writeRecruiterMode(storage: ModeStorage | undefined, active: boolean) {
  try {
    storage?.setItem(RECRUITER_KEY, String(active));
  } catch {
    // The mode still applies for this visit.
  }
}

export function isRecruiterLink(params: URLSearchParams): boolean {
  return params.get(MODE_PARAM) === RECRUITER_PARAM_VALUE;
}
