import { useSearchParams } from "react-router";
import { FINE_POINTER_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { useRecruiterMode } from "@/site/recruiter/recruiterContext";
import type { CursorPhase } from "./cursorPhase";
import { cursorStyleFromParam } from "./cursorPrefs";
import { CursorLayer } from "./CursorLayer";
import { NormalCursorSwitch } from "./NormalCursorSwitch";
import { useNormalCursor } from "./useNormalCursor";

/**
 * Custom cursors (spec §7): only for a fine pointer (mouse or trackpad),
 * never under reduced motion or in recruiter mode, and off when the visitor
 * picks "Normal cursor".
 * `?cursor=frog` swaps in option B. `phase` pins one cursor, e.g. the bird on
 * the office case studies.
 */
export function CustomCursor({ phase }: { phase?: CursorPhase } = {}) {
  const finePointer = useMediaQuery(FINE_POINTER_QUERY);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [normalCursor, setNormalCursor] = useNormalCursor();
  const [searchParams] = useSearchParams();
  const { active: recruiter } = useRecruiterMode();

  if (!finePointer || reducedMotion || recruiter) return null;
  return (
    <>
      {!normalCursor && (
        <CursorLayer style={cursorStyleFromParam(searchParams.get("cursor"))} phase={phase} />
      )}
      <NormalCursorSwitch checked={normalCursor} onCheckedChange={setNormalCursor} />
    </>
  );
}
