import { ArtCanvas } from "@/site/art/ArtCanvas";
import type { ArtRenderer } from "@/site/art/useArtCanvas";
import { scrollProgress } from "./scrollProgress";
import { createSkyScene, drawSkyFrame, type SkyScene } from "./skyScene";

interface SkyView {
  readonly scene: SkyScene;
  /** Visible rows in art px. */
  readonly viewHeight: number;
}

const skyRenderer: ArtRenderer<SkyView> = {
  followsScroll: true,
  measure: (scale) => ({
    width: Math.ceil(window.innerWidth / scale),
    height: Math.ceil(window.innerHeight / scale),
  }),
  // The sky only depends on width; a height change (e.g. a phone's URL bar) reuses it.
  build: ({ width, height }, previous) => ({
    scene: previous?.scene.width === width ? previous.scene : createSkyScene(width),
    viewHeight: height,
  }),
  draw: (ctx, { scene, viewHeight }, time, animate) => {
    const progress = scrollProgress(
      window.scrollY,
      document.documentElement.scrollHeight,
      window.innerHeight,
    );
    drawSkyFrame(ctx, scene, viewHeight, progress, time, animate);
  },
};

/**
 * Fixed full-screen pixel sky behind the page. The slice it shows follows
 * scroll progress: day at the top of the page, night at the bottom.
 */
export function SkyCanvas() {
  return <ArtCanvas renderer={skyRenderer} className="fixed inset-0 -z-10" />;
}
