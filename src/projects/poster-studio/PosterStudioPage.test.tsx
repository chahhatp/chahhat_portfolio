import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { routes } from "@/routes";

const copy = content.posterStudio;
const tool = copy.tool;

async function renderPage() {
  const router = createMemoryRouter(routes, { initialEntries: ["/projects/poster-studio"] });
  render(<RouterProvider router={router} />);
  const frame = await screen.findByRole("region", { name: tool.label });
  return { frame, user: userEvent.setup() };
}

/** The desktop panel's copy of a control (the phone bar repeats some of them). */
const first = <T,>(items: T[]) => items[0];

describe("Poster Studio page", () => {
  it("starts on poster No. 0042 with nothing to undo", async () => {
    const { frame } = await renderPage();
    expect(within(frame).getByText("poster-0042.png")).toBeInTheDocument();
    expect(
      within(frame).getByRole("img", { name: /Golden hour, No\. 0042 · Golden dots · Garden/ }),
    ).toBeInTheDocument();
    for (const undo of within(frame).getAllByRole("button", { name: tool.undo })) {
      expect(undo).toBeDisabled();
    }
  });

  it("shuffles to a new seed and undoes back to it", async () => {
    const { frame, user } = await renderPage();
    await user.click(first(within(frame).getAllByRole("button", { name: tool.shuffle })));
    expect(within(frame).queryByText("poster-0042.png")).toBeNull();
    await user.click(first(within(frame).getAllByRole("button", { name: tool.undo })));
    expect(within(frame).getByText("poster-0042.png")).toBeInTheDocument();
  });

  it("switches pattern and palette, each as an undo step", async () => {
    const { frame, user } = await renderPage();
    await user.click(within(frame).getByRole("radio", { name: tool.patterns.waves }));
    await user.click(within(frame).getByRole("radio", { name: tool.palettes.mono }));
    expect(within(frame).getByRole("img", { name: /Waves · Mono/ })).toBeInTheDocument();
    await user.click(first(within(frame).getAllByRole("button", { name: tool.undo })));
    expect(within(frame).getByRole("img", { name: /Waves · Garden/ })).toBeInTheDocument();
  });

  it("caps the title at 22 characters and says so", async () => {
    const { frame, user } = await renderPage();
    const title = within(frame).getByRole("textbox", { name: tool.title });
    await user.clear(title);
    await user.type(title, "A very long poster title indeed");
    expect(title).toHaveValue("A very long poster tit");
    expect(title).toHaveAccessibleDescription(`22/22 ${tool.characters} · ${tool.limitReached}`);
  });

  it("explains a bad seed inline and keeps the poster", async () => {
    const { frame, user } = await renderPage();
    const seed = within(frame).getByRole("textbox", { name: tool.seed });
    await user.clear(seed);
    await user.type(seed, "ab");
    expect(seed).toHaveAttribute("aria-invalid", "true");
    expect(seed).toHaveAccessibleDescription(tool.seedError);
    expect(within(frame).getByText("poster-0042.png")).toBeInTheDocument();
  });

  it("uses a typed seed", async () => {
    const { frame, user } = await renderPage();
    const seed = within(frame).getByRole("textbox", { name: tool.seed });
    await user.clear(seed);
    await user.type(seed, "7");
    expect(within(frame).getByText("poster-0007.png")).toBeInTheDocument();
  });

  it("shows the case-study sections and the user flow", async () => {
    await renderPage();
    for (const title of [copy.problem.title, copy.decisions.title, copy.designSystem.title]) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }
    const flow = screen.getByRole("list", { name: copy.flow.label });
    expect(within(flow).getAllByRole("listitem")).toHaveLength(copy.flow.steps.length);
  });

  it("links to the neighbouring projects and back to all work", async () => {
    await renderPage();
    const pager = screen.getByRole("navigation", { name: content.caseStudy.pagerLabel });
    expect(within(pager).getByRole("link", { name: "Integration Engine" })).toHaveAttribute(
      "href",
      "/work/integration-engine",
    );
    // Keep It Shirty is hidden for now, so next skips to the plant-care app.
    expect(within(pager).queryByRole("link", { name: "Keep It Shirty" })).toBeNull();
    expect(within(pager).getByRole("link", { name: "Plant-care app concept" })).toHaveAttribute(
      "href",
      "/projects/plant-app",
    );
    expect(within(pager).getByRole("link", { name: content.caseStudy.backToAll })).toHaveAttribute(
      "href",
      "/#work",
    );
  });
});
