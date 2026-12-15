import { ArtCanvas } from "@/site/art/ArtCanvas";
import {
  buildFrameSets,
  drawFrame,
  pixelLayer,
  type FrameSet,
  type Layer,
  type SpriteAtlas,
} from "@/site/art/layers";
import { measureBand, type ArtRenderer } from "@/site/art/useArtCanvas";
import {
  GARDEN_HEIGHT,
  GROUND_TOP,
  HALO_LEVELS,
  MUSHROOM_KINDS,
  generateMushrooms,
  generatePlants,
  groundPixels,
  haloLevel,
  haloPixels,
  mushroomPixels,
  plantPixels,
  plantSway,
  type Mushroom,
  type Plant,
} from "./garden";

/** Mushroom anchors sit one row into the ground so stems look planted. */
const MUSHROOM_BASE = GROUND_TOP + 1;

interface GardenScene {
  readonly width: number;
  /** One frame per whole-pixel sway offset (−sway … +sway) per plant. */
  readonly plants: readonly FrameSet<Plant>[];
  readonly plantAtlas: SpriteAtlas;
  /** One frame per glow level per glowing mushroom. */
  readonly halos: readonly FrameSet<Mushroom>[];
  readonly haloAtlas: SpriteAtlas;
  /** Ground and mushrooms: everything in front that never moves. */
  readonly front: Layer;
}

/** Whole numbers from `from` to `to`, inclusive. */
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

function createGardenScene(width: number): GardenScene {
  const mushrooms = generateMushrooms(width);
  const plants = buildFrameSets(generatePlants(width), (plant) =>
    range(-plant.sway, plant.sway).map((shift) => plantPixels(plant, shift)),
  );
  const halos = buildFrameSets(
    mushrooms.filter((m) => MUSHROOM_KINDS[m.kind].glows),
    (mushroom) => range(0, HALO_LEVELS - 1).map((level) => haloPixels(mushroom, level)),
  );
  const mushroomArt = mushrooms.flatMap((m) =>
    mushroomPixels(m).map((p) => ({ ...p, x: p.x + m.x, y: p.y + MUSHROOM_BASE })),
  );
  return {
    width,
    plants: plants.sets,
    plantAtlas: plants.atlas,
    halos: halos.sets,
    haloAtlas: halos.atlas,
    // Mushrooms come after the ground so their stems win where they overlap.
    front: pixelLayer(width, GARDEN_HEIGHT, [...groundPixels(width), ...mushroomArt]),
  };
}

const gardenRenderer: ArtRenderer<GardenScene> = {
  // Sway and pulse move in whole steps, so 12 redraws a second look the same as 60.
  fps: 12,
  measure: measureBand(GARDEN_HEIGHT),
  build: ({ width }, previous) => (previous?.width === width ? previous : createGardenScene(width)),
  draw: (ctx, scene, time, animated) => {
    ctx.clearRect(0, 0, scene.width, GARDEN_HEIGHT);
    for (const { item: plant, firstFrame } of scene.plants) {
      const frame = firstFrame + plant.sway + plantSway(plant, time, animated);
      drawFrame(ctx, scene.plantAtlas, frame, plant.x, GROUND_TOP);
    }
    for (const { item: mushroom, firstFrame } of scene.halos) {
      const frame = firstFrame + haloLevel(mushroom, time, animated);
      drawFrame(ctx, scene.haloAtlas, frame, mushroom.x, MUSHROOM_BASE);
    }
    ctx.drawImage(scene.front, 0, 0);
  },
};

/** The night garden floor, pinned to the bottom of its container. */
export function GardenCanvas() {
  return <ArtCanvas renderer={gardenRenderer} className="absolute inset-x-0 bottom-0" />;
}
