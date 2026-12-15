import { createContext, useContext } from "react";

export interface RecruiterModeValue {
  /** Effects paused, system cursor, slim recruiter bar. */
  readonly active: boolean;
  /** Turns the mode on and scrolls to Selected work. */
  skipToWork(): void;
  /** Turns the mode off and brings the effects back. */
  exit(): void;
}

/** Outside a provider (e.g. a component tested on its own) the mode is simply off. */
const OFF: RecruiterModeValue = { active: false, skipToWork: () => {}, exit: () => {} };

export const RecruiterModeContext = createContext<RecruiterModeValue>(OFF);

export function useRecruiterMode(): RecruiterModeValue {
  return useContext(RecruiterModeContext);
}
