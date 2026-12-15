import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { HowIBuiltThis } from "./HowIBuiltThis";

const copy = content.howIBuiltThis;

describe("HowIBuiltThis", () => {
  it("opens a dialog with the engineering points", async () => {
    render(<HowIBuiltThis />);
    await userEvent.click(screen.getByRole("button", { name: copy.trigger }));

    const dialog = screen.getByRole("dialog", { name: copy.title });
    expect(within(dialog).getAllByRole("listitem")).toHaveLength(copy.points.length);
    expect(copy.points.length).toBeGreaterThanOrEqual(5);
    expect(copy.points.length).toBeLessThanOrEqual(6);
  });

  it("shows the source placeholder as text, not a broken link", async () => {
    render(<HowIBuiltThis />);
    await userEvent.click(screen.getByRole("button", { name: copy.trigger }));
    const dialog = screen.getByRole("dialog", { name: copy.title });
    expect(within(dialog).queryByRole("link")).toBeNull();
    expect(within(dialog).getByText(new RegExp(copy.sourceLabel))).toBeInTheDocument();
  });

  it("closes again", async () => {
    render(<HowIBuiltThis />);
    await userEvent.click(screen.getByRole("button", { name: copy.trigger }));
    await userEvent.click(screen.getByRole("button", { name: copy.close }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
