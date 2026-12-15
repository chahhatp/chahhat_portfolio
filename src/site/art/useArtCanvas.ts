import { useEffect, type RefObject } from "react";
import { ART_PX_DESKTOP, ART_PX_PHONE, DESKTOP_QUERY } from "./pixels";

export interface ArtSize {
  /** Canvas size in art px. */
  readonly width: number;
  readonly height: number;
}

/**
 * What a pixel-art canvas draws. Pass a module-level constant: the canvas is
 * set up again whenever the renderer object changes.
 */
export interface ArtRenderer<Scene> {
  /** Canvas size in art px for the current art scale (screen px per art px). */
  measure(scale: number, canvas: HTMLCanvasElement): ArtSize;
  /** Pre-renders the static layers. Return `previous` to keep it, e.g. when only the height changed. */
  build(size: ArtSize, previous: Scene | null): Scene;
  /** Draws one frame. `time` is in seconds; `animate` is false under reduced motion. */
  draw(ctx: CanvasRenderingContext2D, scene: Scene, time: number, animate: boolean): void;
  /** Most redraws per second while animating; omit to redraw every display frame. */
  readonly fps?: number;
  /** The frame depends on page scroll: redraw the static frame on scroll under reduced motion. */
  readonly followsScroll?: boolean;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const RESIZE_DEBOUNCE_MS = 150;

/**
 * Runs a pixel-art canvas: art-pixel sizing with crisp scaling, a
 * requestAnimationFrame loop that pauses while the tab is hidden or the
 * canvas is off screen, one static frame under `prefers-reduced-motion`,
 * and full cleanup on unmount.
 */
export function useArtCanvas<Scene>(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  renderer: ArtRenderer<Scene>,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const frameGap = renderer.fps ? 1000 / renderer.fps : 0;
    let scene: Scene | null = null;
    let scale = 0;
    let onScreen = true;
    let frameId = 0;
    let lastFrame = 0;
    let resizeTimer = 0;

    const render = (now: number) => {
      if (scene) renderer.draw(ctx, scene, now / 1000, !reducedMotion.matches);
    };

    const loop = (now: number) => {
      // Small tolerance so a 60 Hz display still hits e.g. 12 fps evenly.
      if (now - lastFrame >= frameGap - 1) {
        lastFrame = now;
        render(now);
      }
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => cancelAnimationFrame(frameId);

    // Animated: redraw every frame (capped at `fps`). Reduced motion: one static frame.
    const start = () => {
      stop();
      if (document.hidden || !onScreen) return;
      lastFrame = -Infinity;
      frameId = requestAnimationFrame(reducedMotion.matches ? render : loop);
    };

    const build = () => {
      const nextScale = desktop.matches ? ART_PX_DESKTOP : ART_PX_PHONE;
      const size = renderer.measure(nextScale, canvas);
      // Resizing a canvas clears it, so skip work when nothing changed.
      if (nextScale === scale && size.width === canvas.width && size.height === canvas.height) {
        return;
      }
      scale = nextScale;
      canvas.width = size.width;
      canvas.height = size.height;
      // Whole art pixels: the canvas may overhang its box by < 1 art px.
      canvas.style.width = `${size.width * scale}px`;
      canvas.style.height = `${size.height * scale}px`;
      ctx.imageSmoothingEnabled = false;
      scene = renderer.build(size, scene);
      start();
    };

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, RESIZE_DEBOUNCE_MS);
    };
    const onScroll = () => {
      if (reducedMotion.matches) start();
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            start();
          });

    build();
    observer?.observe(canvas);
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", build);
    if (renderer.followsScroll) window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", start);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      desktop.removeEventListener("change", build);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", start);
    };
  }, [canvasRef, renderer]);
}

/** `measure` for a full-width band of fixed art height, sized to the canvas's container. */
export function measureBand(height: number): ArtRenderer<unknown>["measure"] {
  return (scale, canvas) => ({
    width: Math.ceil((canvas.parentElement?.clientWidth ?? window.innerWidth) / scale),
    height,
  });
}
