import { useSearchParams } from "react-router";
import { FINE_POINTER_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from "@/lib/useMediaQuery";
import { cursorStyleFromParam } from "./cursorPrefs";
import { CursorLayer } from "./CursorLayer";
import { NormalCursorSwitch } from "./NormalCursorSwitch";
import { useNormalCursor } from "./useNormalCursor";

/**
 * Custom cursors (spec §7): only for a fine pointer (mouse or trackpad),
 * never under reduced motion, and off when the visitor picks "Normal cursor".
 * `?cursor=frog` swaps in option B.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery(FINE_POINTER_QUERY);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);
  const [normalCursor, setNormalCursor] = useNormalCursor();
  const [searchParams] = useSearchParams();

  if (!finePointer || reducedMotion) return null;
  return (
    <>
      {!normalCursor && <CursorLayer style={cursorStyleFromParam(searchParams.get("cursor"))} />}
      <NormalCursorSwitch checked={normalCursor} onCheckedChange={setNormalCursor} />
    </>
  );
}
