import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { LISTED_PROJECTS, pagerProjects } from "./listedProjects";

const hidden = content.home.hiddenProjects;

describe("listed projects", () => {
  it("leaves hidden case studies out", () => {
    for (const slug of hidden) {
      expect(LISTED_PROJECTS.some((p) => p.slug === slug)).toBe(false);
    }
    expect(LISTED_PROJECTS).toHaveLength(content.projects.length - hidden.length);
  });

  it("pages a listed case study through listed ones only", () => {
    expect(pagerProjects(LISTED_PROJECTS[0].slug)).toBe(LISTED_PROJECTS);
  });

  it("lets a hidden case study page through the full list", () => {
    for (const slug of hidden) expect(pagerProjects(slug)).toBe(content.projects);
  });
});
