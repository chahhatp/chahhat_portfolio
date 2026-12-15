import { useEffect, useRef } from "react";
import { scrollProgress } from "./scrollProgress";
import { createSkyScene, drawSkyFrame, type SkyScene } from "./skyScene";

/** Screen px per art px (spec §2c): 3 on phones, 4 from tablet up. */
const ART_PX_PHONE = 3;
const ART_PX_DESKTOP = 4;
const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const RESIZE_DEBOUNCE_MS = 150;

/**
 * Fixed full-screen pixel sky behind the page. The slice it shows follows
 * scroll progress: day at the top of the page, night at the bottom.
 */
export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const desktop = window.matchMedia(DESKTOP_QUERY);
    let scene: SkyScene | null = null;
    let viewHeight = 0;
    let frameId = 0;
    let resizeTimer = 0;

    const draw = (now: number) => {
      if (!scene) return;
      const progress = scrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      drawSkyFrame(ctx, scene, viewHeight, progress, now / 1000, !reducedMotion.matches);
    };

    const loop = (now: number) => {
      draw(now);
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => cancelAnimationFrame(frameId);

    // Animated: redraw every frame. Reduced motion: one static frame per change.
    const start = () => {
      stop();
      if (document.hidden) return;
      frameId = requestAnimationFrame(reducedMotion.matches ? draw : loop);
    };

    const build = () => {
      const scale = desktop.matches ? ART_PX_DESKTOP : ART_PX_PHONE;
      const width = Math.ceil(window.innerWidth / scale);
      viewHeight = Math.ceil(window.innerHeight / scale);
      canvas.width = width;
      canvas.height = viewHeight;
      // Whole art pixels: the canvas may overhang the viewport by < 1 art px.
      canvas.style.width = `${width * scale}px`;
      canvas.style.height = `${viewHeight * scale}px`;
      ctx.imageSmoothingEnabled = false;
      if (scene?.width !== width) scene = createSkyScene(width);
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

    build();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotion.addEventListener("change", start);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="block [image-rendering:pixelated]" />
    </div>
  );
}
