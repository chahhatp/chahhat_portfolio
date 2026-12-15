import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router";
import { REDUCED_MOTION_QUERY } from "@/lib/useMediaQuery";
import { SECTION_IDS } from "@/site/sections";
import { RecruiterModeContext, type RecruiterModeValue } from "./recruiterContext";
import {
  MODE_PARAM,
  isRecruiterLink,
  readRecruiterMode,
  writeRecruiterMode,
} from "./recruiterStorage";

const storage = () => (typeof window === "undefined" ? undefined : window.localStorage);

/** Smooth-scrolls to Selected work (instantly under reduced motion) and moves focus there. */
function scrollToWork() {
  const work = document.getElementById(SECTION_IDS.work);
  if (!work) return;
  const reduced = window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;
  work.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
  work.focus({ preventScroll: true });
}

/** Recruiter mode for every page (spec §2a). Needs to sit inside the router. */
export function RecruiterModeProvider({ children }: { children: ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const fromLink = isRecruiterLink(searchParams);
  const [saved, setSaved] = useState(() => readRecruiterMode(storage()));
  const active = saved || fromLink;

  // A ?mode=recruiter link switches the mode on and remembers it for later visits.
  useEffect(() => {
    if (fromLink) writeRecruiterMode(storage(), true);
  }, [fromLink]);

  const skipToWork = useCallback(() => {
    setSaved(true);
    writeRecruiterMode(storage(), true);
    scrollToWork();
  }, []);

  const exit = useCallback(() => {
    setSaved(false);
    writeRecruiterMode(storage(), false);
    // Drop the link's ?mode=recruiter so a refresh doesn't switch it back on.
    setSearchParams(
      (params) => {
        params.delete(MODE_PARAM);
        return params;
      },
      { replace: true, preventScrollReset: true },
    );
  }, [setSearchParams]);

  const value = useMemo<RecruiterModeValue>(
    () => ({ active, skipToWork, exit }),
    [active, skipToWork, exit],
  );
  return <RecruiterModeContext value={value}>{children}</RecruiterModeContext>;
}
