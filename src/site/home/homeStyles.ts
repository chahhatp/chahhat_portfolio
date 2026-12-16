import { SECTION_IDS, type SectionId } from "@/site/sections";

/** Cream pixel card (spec §2): 4px ink border, hard shadow 4px on phones, 8px from md. */
export const PIXEL_CARD =
  "border-4 border-foreground bg-card text-card-foreground shadow-[4px_4px_0_var(--foreground)] md:shadow-[8px_8px_0_var(--foreground)]";

/** Id of a home section's h2, for `aria-labelledby`. */
export const headingId = (section: SectionId) => `${SECTION_IDS[section]}-heading`;

/** Border colours rotate through the spec §2 item 5 list; the link text matches its card. */
export const CARD_TONES = [
  { border: "border-border-1", text: "text-border-1" },
  { border: "border-border-2", text: "text-border-2" },
  { border: "border-border-3", text: "text-border-3" },
  { border: "border-border-4", text: "text-border-4" },
  { border: "border-border-5", text: "text-border-5" },
  { border: "border-border-6", text: "text-border-6" },
] as const;
