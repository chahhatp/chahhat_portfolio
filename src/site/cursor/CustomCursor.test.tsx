import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FINE_POINTER_QUERY, REDUCED_MOTION_QUERY } from "@/lib/useMediaQuery";
import { CUSTOM_CURSOR_CLASS } from "./CursorLayer";
import { NORMAL_CURSOR_KEY } from "./cursorPrefs";
import { CustomCursor } from "./CustomCursor";

function mockMedia(matching: readonly string[]) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: matching.includes(query),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

const renderCursor = (url = "/") =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <CustomCursor />
    </MemoryRouter>,
  );

const layer = () => document.querySelector("[data-phase]");

beforeEach(() => localStorage.clear());
afterEach(() => vi.unstubAllGlobals());

describe("CustomCursor", () => {
  it("draws nothing for touch / coarse pointers", () => {
    mockMedia([]);
    const { container } = renderCursor();
    expect(container).toBeEmptyDOMElement();
    expect(document.documentElement).not.toHaveClass(CUSTOM_CURSOR_CLASS);
  });

  it("keeps the normal cursor under reduced motion", () => {
    mockMedia([FINE_POINTER_QUERY, REDUCED_MOTION_QUERY]);
    const { container } = renderCursor();
    expect(container).toBeEmptyDOMElement();
  });

  it("shows a decorative, click-through layer and hides the system cursor", () => {
    mockMedia([FINE_POINTER_QUERY]);
    const { unmount } = renderCursor();
    expect(layer()).toHaveAttribute("aria-hidden", "true");
    expect(layer()).toHaveClass("pointer-events-none", "fixed");
    expect(layer()).toHaveAttribute("data-phase", "day");
    expect(layer()?.querySelectorAll("canvas")).toHaveLength(3);
    expect(document.documentElement).toHaveClass(CUSTOM_CURSOR_CLASS);
    unmount();
    expect(document.documentElement).not.toHaveClass(CUSTOM_CURSOR_CLASS);
  });

  it("switches to the normal cursor and remembers it", async () => {
    mockMedia([FINE_POINTER_QUERY]);
    renderCursor();
    const toggle = screen.getByRole("switch", { name: "Normal cursor" });
    expect(toggle).not.toBeChecked();

    await userEvent.click(toggle);
    expect(toggle).toBeChecked();
    expect(layer()).toBeNull();
    expect(document.documentElement).not.toHaveClass(CUSTOM_CURSOR_CLASS);
    expect(localStorage.getItem(NORMAL_CURSOR_KEY)).toBe("true");
  });

  it("starts with the saved choice", () => {
    mockMedia([FINE_POINTER_QUERY]);
    localStorage.setItem(NORMAL_CURSOR_KEY, "true");
    renderCursor();
    expect(screen.getByRole("switch", { name: "Normal cursor" })).toBeChecked();
    expect(layer()).toBeNull();
  });
});
