import { useRef, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { useArtCanvas, type ArtRenderer } from "./useArtCanvas";

interface ArtCanvasProps<Scene> extends Omit<ComponentProps<"div">, "children" | "aria-hidden"> {
  /** A stable object; see {@link ArtRenderer}. */
  renderer: ArtRenderer<Scene>;
  /** Hold the art still, as under reduced motion (e.g. recruiter mode). */
  still?: boolean;
}

/**
 * Decorative pixel-art canvas: hidden from assistive tech and never blocks a
 * click. Extra props (`className` for positioning, `data-*` markers) go to the wrapper.
 */
export function ArtCanvas<Scene>({ renderer, still, className, ...rest }: ArtCanvasProps<Scene>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useArtCanvas(canvasRef, renderer, still);

  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cn("pointer-events-none overflow-hidden", className)}
    >
      <canvas ref={canvasRef} className="block [image-rendering:pixelated]" />
    </div>
  );
}
