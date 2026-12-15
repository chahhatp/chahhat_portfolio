import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkyCanvas } from "./SkyCanvas";

describe("SkyCanvas", () => {
  it("renders a decorative canvas hidden from assistive tech", () => {
    const { container } = render(<SkyCanvas />);
    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveAttribute("aria-hidden", "true");
    expect(wrapper).toHaveClass("pointer-events-none", "fixed");
    expect(wrapper?.querySelector("canvas")).toBeInTheDocument();
  });
});
