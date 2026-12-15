import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MeadowCanvas } from "./MeadowCanvas";

describe("MeadowCanvas", () => {
  it("is a decorative band pinned to the bottom of its container", () => {
    const { container } = render(<MeadowCanvas />);
    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveAttribute("aria-hidden", "true");
    expect(wrapper).toHaveClass("pointer-events-none", "absolute", "bottom-0");
    expect(wrapper?.querySelector("canvas")).toBeInTheDocument();
  });
});
