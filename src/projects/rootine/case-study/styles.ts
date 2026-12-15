import type { ProjectPagerStyle } from "@/site/caseStudy/ProjectPager";

/** Dark glass panel on the page (spec §10, plant-app). */
export const GLASS_CARD = "glass rounded-[var(--radius)] p-5 md:p-7";

export const EYEBROW = "text-xs font-semibold tracking-[0.18em] uppercase";

/** Glass and secondary pill buttons on a soft rule (spec §10, plant-app). */
export const ROOTINE_PAGER: ProjectPagerStyle = {
  rule: "border-border",
  previous: { variant: "glass", className: "rounded-full" },
  backLink: "",
  next: { variant: "secondary", className: "min-h-11 rounded-full" },
  nameOf: (project) => project.title,
};
