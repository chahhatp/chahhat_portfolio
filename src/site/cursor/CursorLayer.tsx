import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { attachCursor, type PhaseCanvases } from "./cursorDriver";
import { CURSOR_PHASES, type CursorPhase } from "./cursorPhase";
import type { CursorStyle } from "./cursorSprites";
import { useCursorPhase } from "./useCursorPhase";

/** Class on <html> that hides the system cursor while this layer is drawn. */
export const CUSTOM_CURSOR_CLASS = "custom-cursor";

/**
 * The pixel cursor: one canvas per phase stacked on the pointer, cross-faded
 * over 250 ms. Decorative and click-through.
 */
interface CursorLayerProps {
  style: CursorStyle;
  /** Pin one phase instead of following the sky under the pointer. */
  phase?: CursorPhase;
}

export function CursorLayer({ style, phase: pinned }: CursorLayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvases = useRef<PhaseCanvases>({ day: null, evening: null, night: null });
  const skyPhase = useCursorPhase();
  const phase = pinned ?? skyPhase;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const html = document.documentElement;
    html.classList.add(CUSTOM_CURSOR_CLASS);
    const detach = attachCursor(root, canvases.current, style);
    return () => {
      detach();
      html.classList.remove(CUSTOM_CURSOR_CLASS);
    };
  }, [style]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-phase={phase}
      className="pointer-events-none fixed top-0 left-0 z-[60] will-change-transform"
    >
      {CURSOR_PHASES.map((p) => (
        <canvas
          key={p}
          ref={(el) => {
            canvases.current[p] = el;
          }}
          className={cn(
            "absolute [image-rendering:pixelated] transition-opacity duration-250",
            p === phase ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
    </div>
  );
}
