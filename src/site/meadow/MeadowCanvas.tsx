import { ArtCanvas } from "@/site/art/ArtCanvas";
import { buildAtlas, drawFrame, pixelLayer, type Layer, type SpriteAtlas } from "@/site/art/layers";
import { measureBand, type ArtRenderer } from "@/site/art/useArtCanvas";
import { MEADOW_PERCH_MARKER } from "@/site/creatures/markers";
import {
  DEPTHS,
  MEADOW_HEIGHT,
  flowerSway,
  generateFlowers,
  headAnchor,
  headPixels,
  islandPixels,
  stemPixels,
  type Flower,
} from "./meadow";

interface MeadowScene {
  readonly width: number;
  readonly island: Layer;
  /** One static stem layer per depth, so heads stay in front of the stems behind them. */
  readonly stems: readonly Layer[];
  readonly flowers: readonly Flower[];
  /** Frame i is the head of flowers[i]. */
  readonly heads: SpriteAtlas;
}

function createMeadowScene(width: number): MeadowScene {
  const flowers = generateFlowers(width);
  return {
    width,
    island: pixelLayer(width, MEADOW_HEIGHT, islandPixels(width)),
    stems: DEPTHS.map((_, depth) =>
      pixelLayer(
        width,
        MEADOW_HEIGHT,
        flowers.filter((f) => f.depth === depth).flatMap(stemPixels),
      ),
    ),
    flowers,
    heads: buildAtlas(flowers.map(headPixels)),
  };
}

const meadowRenderer: ArtRenderer<MeadowScene> = {
  // Sway moves whole pixels, so 12 redraws a second look the same as 60.
  fps: 12,
  measure: measureBand(MEADOW_HEIGHT),
  build: ({ width }, previous) => (previous?.width === width ? previous : createMeadowScene(width)),
  draw: (ctx, scene, time, animate) => {
    ctx.clearRect(0, 0, scene.width, MEADOW_HEIGHT);
    ctx.drawImage(scene.island, 0, 0);
    // Flowers are sorted back to front, so one pass interleaves stems and heads by depth.
    let depth = -1;
    scene.flowers.forEach((flower, i) => {
      if (flower.depth !== depth) {
        depth = flower.depth;
        ctx.drawImage(scene.stems[depth], 0, 0);
      }
      const anchor = headAnchor(flower);
      drawFrame(ctx, scene.heads, i, anchor.x + flowerSway(flower, time, animate), anchor.y);
    });
  },
};

/** The floating grass island with swaying flowers, pinned to the bottom of its container. */
export function MeadowCanvas() {
  return (
    <ArtCanvas
      renderer={meadowRenderer}
      className="absolute inset-x-0 bottom-0"
      {...MEADOW_PERCH_MARKER}
    />
  );
}
