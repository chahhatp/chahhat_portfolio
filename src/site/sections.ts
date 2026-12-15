/** Anchor ids of the home page sections, shared by the nav, the bars and recruiter mode. */
export const SECTION_IDS = {
  about: "about",
  skills: "skills",
  work: "work",
  experience: "experience",
  contact: "contact",
} as const;

export type SectionId = keyof typeof SECTION_IDS;

/** The hero; the sticky bar appears once it has scrolled away. */
export const HERO_ID = "hero";
