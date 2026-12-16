import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { routes } from "@/routes";

const copy = content.shirty;
const store = copy.store;

async function renderPage() {
  const router = createMemoryRouter(routes, { initialEntries: ["/projects/ecommerce-brand"] });
  render(<RouterProvider router={router} />);
  const shop = await screen.findByRole("region", { name: store.label });
  return { shop, user: userEvent.setup() };
}

describe("Keep It Shirty page", () => {
  it("shows the brand, the case study and the pager", async () => {
    await renderPage();
    expect(screen.getByRole("heading", { level: 1, name: "Keep It Shirty" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: copy.mark.title })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: content.caseStudy.pagerLabel })).toBeVisible();
    expect(document.title).toBe(`Keep It Shirty${content.caseStudy.titleSuffix}`);
  });

  it("restyles the playground shirt", async () => {
    const { user } = await renderPage();
    const toy = screen.getByRole("region", { name: copy.playground.title });
    await user.click(within(toy).getByRole("radio", { name: copy.colours.forest }));
    await user.click(within(toy).getByRole("button", { name: copy.playground.peek }));
    const art = within(toy).getByRole("img");
    expect(art).toHaveAccessibleName(expect.stringContaining(copy.colours.forest));
    expect(art).toHaveAccessibleName(expect.stringContaining(copy.playground.artInseam));
    expect(within(toy).getByRole("button", { name: copy.playground.peek })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("toggles the construction lines on the mark", async () => {
    const { user } = await renderPage();
    await user.click(screen.getByRole("button", { name: copy.mark.hide }));
    expect(screen.getByRole("button", { name: copy.mark.show })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("switches moments with tabs", async () => {
    const { user } = await renderPage();
    const [, chai] = copy.moments.items;
    await user.click(screen.getByRole("tab", { name: chai.name }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent(chai.when);
  });

  it("shows XXL as sold out and won't add to bag without a size", async () => {
    const { shop, user } = await renderPage();
    expect(within(shop).getByRole("radio", { name: "XXL, sold out" })).toBeDisabled();
    await user.click(within(shop).getByRole("button", { name: store.product.addToBag }));
    const sizes = within(shop).getByRole("radiogroup", { name: store.product.size });
    expect(sizes).toHaveAccessibleDescription(store.product.sizeError);
    expect(within(sizes).getByRole("radio", { name: "XS" })).toHaveFocus();
  });

  it("finds a size, then checks out as a guest with PIN validation", async () => {
    const { shop, user } = await renderPage();
    await user.click(within(shop).getByRole("button", { name: store.product.findSize }));
    const finder = within(shop).getByRole("radiogroup", { name: store.finder.usual });
    await user.click(within(finder).getByRole("radio", { name: "S" }));
    await user.click(within(shop).getByRole("radio", { name: store.finder.fits.roomy }));
    await user.click(within(shop).getByRole("button", { name: "Use M" }));
    expect(
      within(within(shop).getByRole("radiogroup", { name: store.product.size })).getByRole(
        "radio",
        {
          name: "M",
        },
      ),
    ).toHaveAttribute("aria-checked", "true");

    await user.click(within(shop).getByRole("button", { name: store.product.addToBag }));
    expect(within(shop).getByRole("heading", { name: store.bag.title })).toHaveFocus();
    await user.click(within(shop).getByRole("button", { name: store.bag.checkout }));

    await user.type(within(shop).getByRole("textbox", { name: store.address.name }), "Asha");
    await user.type(
      within(shop).getByRole("textbox", { name: store.address.street }),
      "12 MG Road",
    );
    const pin = within(shop).getByRole("textbox", { name: store.address.pin });
    await user.type(pin, "4110");
    await user.click(within(shop).getByRole("button", { name: store.address.submit }));
    expect(pin).toHaveFocus();
    expect(pin).toHaveAttribute("aria-invalid", "true");
    expect(pin).toHaveAccessibleDescription(
      `${store.address.pinHint} PIN codes have 6 digits. This one has 4.`,
    );

    await user.type(pin, "01");
    await user.click(within(shop).getByRole("button", { name: store.address.submit }));
    expect(within(shop).getByRole("heading", { name: store.done.title })).toHaveFocus();
    expect(within(shop).getByText(/ships to 411001/)).toBeInTheDocument();
  });
});
