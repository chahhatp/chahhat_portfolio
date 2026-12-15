import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import UiGallery from "@/dev/UiGallery";
import { frames, samples, themes } from "@/dev/samples";
import { routes } from "@/routes";

describe("UiGallery", () => {
  it("shows all four themes in both the phone and desktop rows", () => {
    render(<UiGallery />);
    for (const frame of frames) {
      const row = screen.getByRole("region", { name: frame.label });
      for (const theme of themes) {
        const panel = within(row).getByRole("region", { name: theme.name });
        expect(panel).toHaveClass(theme.className);
      }
    }
  });

  it("wires each input's error text through aria-describedby", () => {
    render(<UiGallery />);
    const inputs = screen.getAllByLabelText(samples.field.label);
    expect(inputs).toHaveLength(themes.length * frames.length);
    for (const input of inputs) {
      expect(input).toHaveAttribute("aria-invalid", "true");
      expect(input).toHaveAccessibleDescription(samples.field.error);
    }
  });

  it("is reachable at /dev/ui in development", async () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/dev/ui"] });
    render(<RouterProvider router={router} />);
    expect(
      await screen.findByRole("heading", { level: 1, name: samples.pageTitle }),
    ).toBeInTheDocument();
  });
});
