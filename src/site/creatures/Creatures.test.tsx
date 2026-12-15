import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Creatures } from "./Creatures";

describe("Creatures", () => {
  it("is a fixed, decorative overlay that never blocks a click", () => {
    const { container } = render(<Creatures />);
    const wrapper = container.firstElementChild;
    expect(wrapper).toHaveAttribute("aria-hidden", "true");
    expect(wrapper).toHaveClass("pointer-events-none", "fixed", "inset-0");
  });

  it("mounts and unmounts its listeners cleanly", () => {
    const { unmount } = render(<Creatures />);
    expect(() => unmount()).not.toThrow();
  });
});
