import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { routes } from "@/routes";

const copy = content.cityLight;
const ROUTE = "/projects/city-light";

/** The page is a lazy route: resolves once its heading is in. */
async function renderPage() {
  const router = createMemoryRouter(routes, { initialEntries: [ROUTE] });
  render(<RouterProvider router={router} />);
  await screen.findByRole("heading", { level: 1, name: "City Light" });
}

describe("City Light page", () => {
  it("shows the pixel cover and the four sections", async () => {
    await renderPage();
    expect(screen.getByRole("img", { name: /dark Indian city skyline/ })).toHaveAttribute(
      "src",
      assetUrl("/covers/city-light.png"),
    );
    for (const title of Object.values(copy.sections)) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }
  });

  it("links to the live game in a new tab, and not to the private source", async () => {
    await renderPage();
    const play = screen.getByRole("link", { name: copy.playLabel });
    expect(play).toHaveAttribute("href", copy.playUrl);
    expect(play).toHaveAttribute("target", "_blank");
    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href") ?? "");
    expect(links.some((href) => href.includes("github.com/chahhatp/city-light"))).toBe(false);
  });

  it("lists every control", async () => {
    await renderPage();
    for (const { input, action } of copy.controls) {
      expect(screen.getByText(input)).toBeInTheDocument();
      expect(screen.getByText(action)).toBeInTheDocument();
    }
  });
});
