import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { Nav } from "./Nav";

const renderNav = () =>
  render(
    <MemoryRouter>
      <Nav />
    </MemoryRouter>,
  );

describe("Nav", () => {
  it("has a Résumé download that goes through the base path", () => {
    renderNav();
    const resume = screen.getByRole("link", { name: content.nav.resume });
    expect(resume).toHaveAttribute("href", assetUrl(content.resumeUrl));
    expect(resume).toHaveAttribute("download");
  });

  it("links to every home section", () => {
    renderNav();
    const nav = screen.getByRole("navigation", { name: content.nav.mainLabel });
    for (const [id, label] of Object.entries(content.nav.links)) {
      expect(within(nav).getByRole("link", { name: label })).toHaveAttribute("href", `#${id}`);
    }
  });

  it("opens the phone menu in a Sheet with the same links", async () => {
    renderNav();
    await userEvent.click(screen.getByRole("button", { name: content.nav.menu }));
    const sheet = screen.getByRole("dialog", { name: content.nav.menuTitle });
    expect(within(sheet).getAllByRole("link")).toHaveLength(4);

    await userEvent.click(within(sheet).getByRole("link", { name: content.nav.links.work }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
