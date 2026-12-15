import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { routes } from "@/routes";

const copy = content.rootine.app;

async function renderPage() {
  const router = createMemoryRouter(routes, { initialEntries: ["/projects/plant-app"] });
  render(<RouterProvider router={router} />);
  const app = await screen.findByRole("region", { name: copy.label });
  return { app, user: userEvent.setup() };
}

function plantNames(app: HTMLElement): string[] {
  const list = within(app).getByRole("list", { name: copy.listLabel });
  return within(list)
    .getAllByRole("listitem")
    .map((item) => item.querySelector(".font-semibold")?.textContent ?? "");
}

describe("Rootine page", () => {
  it("shows the page and the case study", async () => {
    await renderPage();
    expect(screen.getByRole("heading", { level: 1, name: "Rootine" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: content.rootine.decisions.title }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: content.caseStudy.pagerLabel })).toBeVisible();
  });

  it("lists the thirstiest plant first and counts today's jobs", async () => {
    const { app } = await renderPage();
    expect(plantNames(app)).toEqual(["Boston fern", "Monstera", "Pothos", "Snake plant"]);
    expect(within(app).getByRole("progressbar")).toHaveAccessibleName(
      fill(copy.progress, { done: 0, total: 3 }),
    );
    // One button per row: the upcoming snake plant has no Water button.
    expect(within(app).queryByRole("button", { name: "Water Snake plant" })).toBeNull();
  });

  it("waters a plant: progress fills, the row says Done and sinks", async () => {
    const { app, user } = await renderPage();
    await user.click(within(app).getByRole("button", { name: "Water Boston fern" }));
    expect(within(app).getByRole("progressbar")).toHaveAccessibleName(
      fill(copy.progress, { done: 1, total: 3 }),
    );
    expect(within(app).getByText(copy.done)).toBeInTheDocument();
    expect(plantNames(app).at(-1)).toBe("Boston fern");
  });

  it("opens a plant's page and waters it from there", async () => {
    const { app, user } = await renderPage();
    await user.click(within(app).getByRole("button", { name: /^Monstera/ }));
    const heading = within(app).getByRole("heading", { name: "Monstera" });
    expect(heading).toHaveFocus();
    expect(within(app).getByRole("meter")).toHaveAttribute("aria-valuenow", "0");
    await user.click(within(app).getByRole("button", { name: copy.detail.waterNow }));
    expect(within(app).getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
    expect(within(app).getByRole("button", { name: copy.detail.wateredNow })).toBeDisabled();
    await user.click(within(app).getByRole("button", { name: copy.detail.back }));
    expect(within(app).getByRole("heading", { name: copy.todayTitle })).toHaveFocus();
  });

  it("won't add a plant without a name, and says why next to the field", async () => {
    const { app, user } = await renderPage();
    await user.click(within(app).getByRole("button", { name: copy.tabs.add }));
    await user.click(within(app).getByRole("button", { name: copy.add.submit }));
    const name = within(app).getByRole("textbox", { name: copy.add.nameLabel });
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription(copy.add.nameError);
  });

  it("adds a plant with the chosen interval", async () => {
    const { app, user } = await renderPage();
    await user.click(within(app).getByRole("button", { name: copy.tabs.add }));
    await user.type(
      within(app).getByRole("textbox", { name: copy.add.nameLabel }),
      "  Kitchen basil ",
    );
    await user.click(within(app).getByRole("radio", { name: "3 days" }));
    await user.click(within(app).getByRole("button", { name: copy.add.submit }));

    expect(plantNames(app)).toContain("Kitchen basil");
    await user.click(within(app).getByRole("button", { name: /^Kitchen basil/ }));
    expect(within(app).getByText("3 days")).toBeInTheDocument();
  });
});
