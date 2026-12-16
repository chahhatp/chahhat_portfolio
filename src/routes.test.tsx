import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { routes } from "@/routes";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

describe("routes", () => {
  it("renders the home page at /", () => {
    renderAt("/");
    expect(screen.getByRole("heading", { level: 1, name: content.name })).toBeInTheDocument();
  });

  // Rootine and Keep It Shirty lead with their own names, as on the boards; the rest with the project title.
  it.each(content.projects.map((p) => [p.route, p.appName ?? p.brand ?? p.title]))(
    "renders %s with its title",
    async (route, title) => {
      renderAt(route);
      // Some project pages are lazy-loaded, so wait for the heading.
      expect(await screen.findByRole("heading", { level: 1, name: title })).toBeInTheDocument();
    },
  );

  it("has a route for all six case studies", () => {
    expect(content.projects).toHaveLength(6);
  });

  it("shows the 404 page with a link home for unknown paths", () => {
    renderAt("/no/such/page");
    expect(
      screen.getByRole("heading", { level: 1, name: content.notFound.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: content.notFound.homeLink })).toHaveAttribute(
      "href",
      "/",
    );
    expect(document.title).toBe(content.notFound.pageTitle);
  });
});
