import { useState } from "react";
import { ArtCanvas } from "@/site/art/ArtCanvas";
import { measureViewport, type ArtRenderer } from "@/site/art/useArtCanvas";
import { scrollProgress } from "./scrollProgress";
import { createSkyScene, drawSkyFrame, type SkyScene } from "./skyScene";

interface SkyView {
  readonly scene: SkyScene;
  /** Visible rows in art px. */
  readonly viewHeight: number;
}

/** Progress that frames the orange-to-violet evening band (case-study pages, spec §2b). */
export const EVENING_SKY = 0.46;

/** A sky renderer; `fixedProgress` pins one slice instead of following scroll. */
function createSkyRenderer(fixedProgress?: number): ArtRenderer<SkyView> {
  return {
    followsScroll: fixedProgress === undefined,
    measure: measureViewport,
    // The sky only depends on width; a height change (e.g. a phone's URL bar) reuses it.
    build: ({ width, height }, previous) => ({
      scene: previous?.scene.width === width ? previous.scene : createSkyScene(width),
      viewHeight: height,
    }),
    draw: (ctx, { scene, viewHeight }, time, animate) => {
      const progress =
        fixedProgress ??
        scrollProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight);
      drawSkyFrame(ctx, scene, viewHeight, progress, time, animate);
    },
  };
}

const scrollSky = createSkyRenderer();

/**
 * Fixed full-screen pixel sky behind the page. By default the slice follows
 * scroll progress: day at the top of the page, night at the bottom. With
 * `fixedProgress` it shows one calm, still slice instead.
 */
export function SkyCanvas({ fixedProgress }: { fixedProgress?: number }) {
  // A pinned sky gets its own renderer (stable for the component's life).
  const [renderer] = useState(() =>
    fixedProgress === undefined ? scrollSky : createSkyRenderer(fixedProgress),
  );
  return (
    <ArtCanvas
      renderer={renderer}
      still={fixedProgress !== undefined}
      className="fixed inset-0 -z-10"
    />
  );
}
