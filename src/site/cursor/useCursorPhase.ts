import { useEffect, useState } from "react";
import { cursorPhase, pointerPageProgress, type CursorPhase } from "./cursorPhase";

/**
 * The cursor phase at the pointer's spot on the page. Updates on pointer
 * move and scroll; re-renders only when the phase itself changes.
 */
export function useCursorPhase(): CursorPhase {
  const [phase, setPhase] = useState<CursorPhase>("day");

  useEffect(() => {
    let pointerY = 0;
    const update = () => {
      const progress = pointerPageProgress(
        window.scrollY + pointerY,
        document.documentElement.scrollHeight,
      );
      setPhase(cursorPhase(progress));
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerY = e.clientY;
      update();
    };

    update();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return phase;
}
