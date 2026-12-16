import { content } from "@/content";

type Project = (typeof content.projects)[number];

/** Projects shown on the home grid and in prev/next links; `home.hiddenProjects` keeps one out for now. */
export const LISTED_PROJECTS: readonly Project[] = content.projects.filter(
  (p) => !content.home.hiddenProjects.includes(p.slug),
);

/**
 * The list to page through from a case study. A hidden case study's page still
 * works, so it pages through the full list; listed ones skip the hidden pages.
 */
export function pagerProjects(slug: string): readonly Project[] {
  return LISTED_PROJECTS.some((p) => p.slug === slug) ? LISTED_PROJECTS : content.projects;
}
