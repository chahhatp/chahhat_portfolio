import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { content } from "@/content";
import { routes } from "@/routes";
import { SECTION_IDS } from "@/site/sections";

function renderHome() {
  const router = createMemoryRouter(routes, { initialEntries: ["/"] });
  render(<RouterProvider router={router} />);
}

const section = (id: keyof typeof SECTION_IDS) =>
  document.getElementById(SECTION_IDS[id]) as HTMLElement;

beforeEach(() => localStorage.clear());

describe("home sections", () => {
  it("has every section, labelled by its heading and focusable for Skip to work", () => {
    renderHome();
    for (const id of Object.keys(SECTION_IDS) as (keyof typeof SECTION_IDS)[]) {
      expect(screen.getByRole("region", { name: content.sections[id] })).toBe(section(id));
      expect(section(id)).toHaveAttribute("tabindex", "-1");
    }
  });

  it("shows the hero with both buttons", () => {
    renderHome();
    expect(screen.getByRole("heading", { level: 1, name: content.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: content.home.viewWork })).toHaveAttribute(
      "href",
      `#${SECTION_IDS.work}`,
    );
  });

  it("links a card to each shown case study, in two groups", () => {
    renderHome();
    const work = section("work");
    for (const group of Object.values(content.home.groups)) {
      expect(within(work).getByRole("heading", { name: group.title })).toBeInTheDocument();
    }
    for (const project of content.projects) {
      const link = within(work).queryByRole("link", { name: new RegExp(project.title) });
      if (content.home.hiddenProjects.includes(project.slug)) {
        expect(link).toBeNull();
      } else {
        expect(link).toHaveAttribute("href", project.route);
      }
    }
  });

  it("lists every skill and job from content", () => {
    renderHome();
    for (const skill of Object.values(content.skills).flat()) {
      expect(within(section("skills")).getByText(skill)).toBeInTheDocument();
    }
    expect(within(section("experience")).getAllByRole("listitem")).toHaveLength(
      content.experience.length,
    );
  });

  it("offers email, LinkedIn and GitHub in the contact card, with no extra résumé button", () => {
    renderHome();
    const contact = within(section("contact"));
    expect(contact.getByRole("link", { name: content.contact.email })).toHaveAttribute(
      "href",
      `mailto:${content.contact.email}`,
    );
    expect(contact.getByRole("link", { name: content.home.linkedin })).toBeInTheDocument();
    expect(contact.queryByRole("link", { name: content.nav.resume })).not.toBeInTheDocument();
    expect(contact.getByRole("link", { name: content.home.github })).toHaveAttribute(
      "href",
      content.contact.github,
    );
  });
});
