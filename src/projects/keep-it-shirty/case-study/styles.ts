import type { ProjectPagerStyle } from "@/site/caseStudy/ProjectPager";

/** Small caps eyebrow in pink-ink (6.4:1 on cream). */
export const EYEBROW = "text-xs font-semibold tracking-[0.18em] text-pink-ink uppercase";

/** Big Fraunces section title (type scale 42 → 68). */
export const TITLE =
  "font-heading text-[42px] leading-[1.05] font-black text-balance md:text-[68px]";

/** White card with a forest outline and a 21px radius (spacing scale). */
export const CARD = "rounded-[21px] border-2 border-foreground bg-card p-[21px] md:p-[34px]";

/** Dashed grey photo slot for material that hasn't been shot yet. */
export const SLOT =
  "flex items-center justify-center rounded-[21px] border-2 border-dashed border-foreground bg-card p-[21px] text-center text-sm";

export const SHIRTY_PAGER: ProjectPagerStyle = {
  rule: "border-t-[3px] border-dashed border-heart",
  previous: {
    variant: "outline",
    className: "min-h-11 rounded-full border-2 border-foreground bg-transparent font-semibold",
  },
  backLink: "font-semibold text-pink-ink",
  next: { variant: "default", className: "min-h-11 rounded-full font-semibold" },
  nameOf: (project) => project.title,
};
