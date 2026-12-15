import { content } from "@/content";
import type { WorkProject } from "./officeTypes";

type Project = (typeof content.projects)[number];

function isWorkProject(project: Project): project is Project & WorkProject {
  return project.group === "work" && "visuals" in project;
}

/** The office case studies, in content order. */
export const WORK_PROJECTS: readonly WorkProject[] = content.projects.filter(isWorkProject);

export function workProject(slug: string): WorkProject {
  const project = WORK_PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`No work project in content.ts with slug "${slug}"`);
  return project;
}
