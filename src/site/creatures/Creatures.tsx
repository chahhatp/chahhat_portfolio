import { useState } from "react";
import { ArtCanvas } from "@/site/art/ArtCanvas";
import { createCreaturesRenderer } from "./creaturesScene";

/**
 * Butterflies and fireflies flying across the whole page (spec §4b): one
 * fixed, click-through canvas above the content and below the cursor layer.
 */
export function Creatures() {
  // One renderer (world, sprites, input) per mounted overlay.
  const [renderer] = useState(createCreaturesRenderer);
  return <ArtCanvas renderer={renderer} className="fixed inset-0 z-20" />;
}
