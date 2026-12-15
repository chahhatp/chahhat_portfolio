import type { ProjectPagerStyle } from "@/site/caseStudy/ProjectPager";

/** 1px ink border, radius 8, white surface: the studio card (spec §10, poster-studio). */
export const STUDIO_CARD = "rounded-lg border border-foreground bg-card p-5 md:p-6";

/** Small blue mono caps above a heading. */
export const EYEBROW = "font-code text-xs font-medium tracking-[0.18em] text-primary uppercase";

/** Ink rule, outline / solid buttons; personal projects go by their product name ("Keep It Shirty"). */
export const STUDIO_PAGER: ProjectPagerStyle = {
  rule: "border-foreground",
  previous: { variant: "outline", className: "min-h-11 bg-card" },
  backLink: "text-primary",
  next: { className: "min-h-11" },
  nameOf: (project) => ("brand" in project && project.brand) || project.title,
};

/** Highlight-yellow Résumé button on the ink top bar. */
export const STUDIO_RESUME =
  "border-2 bg-highlight font-pixel text-foreground shadow-none hover:bg-highlight/90";
