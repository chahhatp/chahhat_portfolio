import { useEffect, useState } from "react";
import { ArtCanvas } from "@/site/art/ArtCanvas";
import { useRecruiterMode } from "@/site/recruiter/recruiterContext";
import { createCreaturesRenderer } from "./creaturesScene";

/**
 * Butterflies and fireflies flying across the whole page (spec §4b): one
 * fixed, click-through canvas above the content and below the cursor layer.
 * Recruiter mode pauses them, stops the petals and hides 70%.
 */
export function Creatures() {
  // One renderer (world, sprites, input) per mounted overlay.
  const [renderer] = useState(createCreaturesRenderer);
  const { active: recruiter } = useRecruiterMode();

  useEffect(() => {
    renderer.setThinned(recruiter);
  }, [renderer, recruiter]);

  return <ArtCanvas renderer={renderer} still={recruiter} className="fixed inset-0 z-20" />;
}
