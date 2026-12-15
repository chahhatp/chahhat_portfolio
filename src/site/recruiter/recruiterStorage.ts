/**
 * Recruiter mode (spec §2a): saved in localStorage, and switched on by
 * `?mode=recruiter` so a link in a job application opens straight into it.
 * Pure: storage is passed in.
 */
import { readFlag, writeFlag, type FlagStorage } from "@/lib/storageFlag";

export const RECRUITER_KEY = "pixel-garden:recruiter-mode";
export const MODE_PARAM = "mode";
const RECRUITER_PARAM_VALUE = "recruiter";

export type ModeStorage = FlagStorage;

/** False when nothing is saved or storage is blocked. */
export function readRecruiterMode(storage: ModeStorage | undefined): boolean {
  return readFlag(storage, RECRUITER_KEY);
}

/** Saves the mode; blocked storage only means it isn't remembered next visit. */
export function writeRecruiterMode(storage: ModeStorage | undefined, active: boolean) {
  writeFlag(storage, RECRUITER_KEY, active);
}

export function isRecruiterLink(params: URLSearchParams): boolean {
  return params.get(MODE_PARAM) === RECRUITER_PARAM_VALUE;
}
