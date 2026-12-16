import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it } from "vitest";
import { content } from "@/content";
import { routes } from "@/routes";
import { RECRUITER_KEY } from "./recruiterStorage";

function renderHome(path = "/") {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

const recruiterBar = () => screen.queryByRole("navigation", { name: content.recruiter.barLabel });

beforeEach(() => localStorage.clear());

describe("recruiter mode", () => {
  it("is off by default, with the normal nav", () => {
    renderHome();
    expect(recruiterBar()).toBeNull();
    expect(screen.getByRole("navigation", { name: content.nav.mainLabel })).toBeInTheDocument();
  });

  it("makes Skip to work the first Tab stop", async () => {
    renderHome();
    await userEvent.tab();
    expect(document.activeElement).toHaveTextContent(content.recruiter.skipToWork);
  });

  it("Skip to work turns it on, shows the slim bar and moves focus to Selected work", async () => {
    renderHome();
    const [, heroButton] = screen.getAllByRole("link", { name: content.recruiter.skipToWork });
    await userEvent.click(heroButton);

    const bar = recruiterBar();
    expect(bar).toBeInTheDocument();
    // The home page has Résumé links of its own, so look inside the bar.
    for (const name of [
      content.recruiter.links.work,
      content.recruiter.links.experience,
      content.nav.resume,
      content.nav.email,
    ]) {
      expect(within(bar as HTMLElement).getByRole("link", { name })).toBeInTheDocument();
    }
    expect(document.activeElement).toHaveAttribute("id", "work");
    expect(localStorage.getItem(RECRUITER_KEY)).toBe("true");
  });

  it("opens straight into it from ?mode=recruiter and remembers it", () => {
    renderHome("/?mode=recruiter");
    expect(recruiterBar()).toBeInTheDocument();
    expect(localStorage.getItem(RECRUITER_KEY)).toBe("true");
  });

  it("starts in it when it was saved", () => {
    localStorage.setItem(RECRUITER_KEY, "true");
    renderHome();
    expect(recruiterBar()).toBeInTheDocument();
  });

  it("exits, brings the nav back and drops ?mode=recruiter", async () => {
    const router = renderHome("/?mode=recruiter");
    await userEvent.click(screen.getByRole("button", { name: content.recruiter.exit }));

    expect(recruiterBar()).toBeNull();
    expect(screen.getByRole("navigation", { name: content.nav.mainLabel })).toBeInTheDocument();
    expect(router.state.location.search).toBe("");
    expect(localStorage.getItem(RECRUITER_KEY)).toBe("false");
  });
});
