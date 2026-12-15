import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { routes } from "@/routes";
import { WORK_PROJECTS } from "./workProjects";

const copy = content.caseStudy;

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe.each(WORK_PROJECTS.map((p) => [p.title, p] as const))("%s case study", (_, project) => {
  it("has the header: cover, title, result and facts", () => {
    renderAt(project.route);
    expect(screen.getByRole("heading", { level: 1, name: project.title })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: project.coverAlt })).toHaveAttribute(
      "src",
      assetUrl(project.cover),
    );
    expect(screen.getAllByText(project.result).length).toBeGreaterThan(0);
    const facts = document.querySelector("dl");
    if (!(facts instanceof HTMLElement)) throw new Error("no facts list");
    for (const tool of project.tools) expect(within(facts).getByText(tool)).toBeInTheDocument();
  });

  it("has the four sections and the confidentiality note", () => {
    renderAt(project.route);
    for (const title of Object.values(copy.sections)) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }
    expect(screen.getByText(copy.confidential)).toBeInTheDocument();
  });

  it("draws every listed visual with its caption, marked as sample data", () => {
    renderAt(project.route);
    const figures = screen.getAllByRole("figure");
    expect(figures).toHaveLength(project.visuals.length);
    project.visuals.forEach((visual, i) => {
      expect(
        within(figures[i]).getByText(visual.caption, { selector: "span" }),
      ).toBeInTheDocument();
      expect(within(figures[i]).getByText(copy.sampleData)).toBeInTheDocument();
    });
  });

  it("sets the page title", () => {
    renderAt(project.route);
    expect(document.title).toBe(`${project.title}${copy.titleSuffix}`);
  });

  it("links back to the work section on the home page", () => {
    renderAt(project.route);
    expect(screen.getByRole("link", { name: copy.allWork })).toHaveAttribute("href", "/#work");
    expect(screen.getByRole("link", { name: copy.backToAll })).toHaveAttribute("href", "/#work");
  });
});

describe("case-study pager", () => {
  it("goes through the projects in content order without wrapping", () => {
    const [first, second] = content.projects;
    renderAt(first.route);
    const pager = screen.getByRole("navigation", { name: copy.pagerLabel });
    expect(within(pager).queryByRole("link", { name: new RegExp(copy.previous) })).toBeNull();
    expect(
      within(pager).getByRole("link", { name: `${copy.next}: ${second.title}` }),
    ).toHaveAttribute("href", second.route);
  });
});
