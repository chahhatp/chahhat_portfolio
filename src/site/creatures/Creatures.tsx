import { useEffect, useState } from "react";
import { ArtCanvas } from "@/site/art/ArtCanvas";
import { useRecruiterMode } from "@/site/recruiter/recruiterContext";
import { createCreaturesRenderer } from "./creaturesScene";

/**
 * Butterflies and fireflies flying across the whole page (spec §4b): one
 * fixed, click-through canvas. It sits above the sky, meadow and garden but
 * below the home sections (z-10), so creatures roam behind the text cards,
 * headings and the hero name instead of over them.
 * Recruiter mode pauses them, stops the petals and hides 70%.
 */
export function Creatures() {
  // One renderer (world, sprites, input) per mounted overlay.
  const [renderer] = useState(createCreaturesRenderer);
  const { active: recruiter } = useRecruiterMode();

  useEffect(() => {
    renderer.setThinned(recruiter);
  }, [renderer, recruiter]);

  return <ArtCanvas renderer={renderer} still={recruiter} className="fixed inset-0 z-[5]" />;
}
