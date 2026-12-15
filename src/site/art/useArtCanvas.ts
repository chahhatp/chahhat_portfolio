import { useEffect, useRef, type RefObject } from "react";
import { REDUCED_MOTION_QUERY } from "@/lib/useMediaQuery";
import { frameLoop } from "./frameLoop";
import { ART_PX_DESKTOP, ART_PX_PHONE, DESKTOP_QUERY } from "./pixels";

export interface ArtSize {
  /** Canvas size in art px. */
  readonly width: number;
  readonly height: number;
}

/**
 * What a pixel-art canvas draws. Pass a stable object (a module-level
 * constant, or one created once per component): the canvas is set up again
 * whenever the renderer object changes.
 */
export interface ArtRenderer<Scene> {
  /** Canvas size in art px for the current art scale (screen px per art px). */
  measure(scale: number, canvas: HTMLCanvasElement): ArtSize;
  /** Pre-renders the static layers. Return `previous` to keep it, e.g. when only the height changed. */
  build(size: ArtSize, previous: Scene | null): Scene;
  /**
   * Draws one frame. `time` is in seconds; `animate` is false under reduced
   * motion. `dt` is the seconds since the previous drawn frame (0 on the first
   * frame after a pause, capped at {@link MAX_FRAME_DT}).
   */
  draw(
    ctx: CanvasRenderingContext2D,
    scene: Scene,
    time: number,
    animate: boolean,
    dt: number,
  ): void;
  /** Starts anything the renderer listens to (input, observers); returns the cleanup. */
  attach?(): () => void;
  /** Most redraws per second while animating; omit to redraw every display frame. */
  readonly fps?: number;
  /** The frame depends on page scroll: redraw the static frame on scroll under reduced motion. */
  readonly followsScroll?: boolean;
}

/** Longest step handed to `draw`, so a slow frame never makes physics jump. */
export const MAX_FRAME_DT = 0.05;
const RESIZE_DEBOUNCE_MS = 150;

/**
 * Runs a pixel-art canvas: art-pixel sizing with crisp scaling, frames from
 * the page's shared {@link frameLoop} that pause while the tab is hidden or
 * the canvas is off screen, one static frame under `prefers-reduced-motion` or
 * while `still` is set (redrawn on scroll for scroll-following art), and
 * full cleanup on unmount.
 */
export function useArtCanvas<Scene>(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  renderer: ArtRenderer<Scene>,
  still = false,
) {
  // Read inside the loop, so pausing never tears down the canvas or its scene.
  const stillRef = useRef(still);
  const restartRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stillRef.current = still;
    restartRef.current?.();
  }, [still]);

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
    let unsubscribe: (() => void) | null = null;
    let lastFrame = 0;
    let lastDraw = -1;
    let resizeTimer = 0;

    // Reduced motion, or paused by the page (recruiter mode): draw still frames only.
    const isStill = () => reducedMotion.matches || stillRef.current;

    const render = (now: number) => {
      const dt = lastDraw < 0 ? 0 : Math.min(MAX_FRAME_DT, (now - lastDraw) / 1000);
      lastDraw = now;
      if (scene) renderer.draw(ctx, scene, now / 1000, !isStill(), dt);
    };

    const stop = () => {
      unsubscribe?.();
      unsubscribe = null;
    };

    // Animated: redraw every frame (capped at `fps`). Still: one static frame, then leave the loop.
    const onFrame = (now: number) => {
      if (isStill()) {
        stop();
        render(now);
        return;
      }
      // Small tolerance so a 60 Hz display still hits e.g. 12 fps evenly.
      if (now - lastFrame >= frameGap - 1) {
        lastFrame = now;
        render(now);
      }
    };

    const start = () => {
      stop();
      if (document.hidden || !onScreen) return;
      lastFrame = -Infinity;
      lastDraw = -1;
      unsubscribe = frameLoop.subscribe(onFrame);
    };
    restartRef.current = start;

    const build = () => {
      const nextScale = currentArtScale();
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
      if (isStill()) start();
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            start();
          });

    const detach = renderer.attach?.();
    build();
    observer?.observe(canvas);
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", build);
    if (renderer.followsScroll) window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", start);

    return () => {
      restartRef.current = null;
      detach?.();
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

/** Screen px per art px right now: 3 on phones, 4 from tablet up (spec §2c). */
export function currentArtScale(): number {
  return window.matchMedia(DESKTOP_QUERY).matches ? ART_PX_DESKTOP : ART_PX_PHONE;
}

/** `measure` for a canvas covering the whole viewport. */
export const measureViewport: ArtRenderer<unknown>["measure"] = (scale) => ({
  width: Math.ceil(window.innerWidth / scale),
  height: Math.ceil(window.innerHeight / scale),
});

/** `measure` for a full-width band of fixed art height, sized to the canvas's container. */
export function measureBand(height: number): ArtRenderer<unknown>["measure"] {
  return (scale, canvas) => ({
    width: Math.ceil((canvas.parentElement?.clientWidth ?? window.innerWidth) / scale),
    height,
  });
}
