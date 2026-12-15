import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useArtCanvas, type ArtRenderer } from "./useArtCanvas";

interface ArtCanvasProps<Scene> {
  /** Module-level constant; see {@link ArtRenderer}. */
  renderer: ArtRenderer<Scene>;
  /** Positioning for the wrapper (e.g. `fixed inset-0`). */
  className?: string;
}

/** Decorative pixel-art canvas: hidden from assistive tech and never blocks a click. */
export function ArtCanvas<Scene>({ renderer, className }: ArtCanvasProps<Scene>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useArtCanvas(canvasRef, renderer);

  return (
    <div aria-hidden="true" className={cn("pointer-events-none overflow-hidden", className)}>
      <canvas ref={canvasRef} className="block [image-rendering:pixelated]" />
    </div>
  );
}
