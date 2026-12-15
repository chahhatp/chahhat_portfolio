import { describe, expect, it } from "vitest";
import { canUndo, commit, createHistory, HISTORY_LIMIT, preview, push, undo } from "./history";

const start = { seed: 1, density: 60 };

describe("history", () => {
  it("starts with nothing to undo", () => {
    expect(canUndo(createHistory(start))).toBe(false);
  });

  it("undoes pushed changes in reverse order", () => {
    let h = createHistory(start);
    h = push(h, { seed: 2, density: 60 });
    h = push(h, { seed: 3, density: 60 });
    h = undo(h);
    expect(h.present.seed).toBe(2);
    h = undo(h);
    expect(h.present).toEqual(start);
    expect(canUndo(h)).toBe(false);
  });

  it("makes a run of previews one undo step once committed", () => {
    let h = createHistory(start);
    for (const density of [61, 70, 85]) h = preview(h, { seed: 1, density });
    h = commit(h);
    expect(h.past).toHaveLength(1);
    expect(undo(h).present).toEqual(start);
  });

  it("drops an uncommitted edit before going back further", () => {
    let h = push(createHistory(start), { seed: 2, density: 60 });
    h = preview(h, { seed: 2, density: 90 });
    h = undo(h);
    expect(h.present).toEqual({ seed: 2, density: 60 });
  });

  it("skips commits that change nothing", () => {
    const h = push(createHistory(start), { ...start });
    expect(h.past).toHaveLength(0);
  });

  it("keeps at most HISTORY_LIMIT steps", () => {
    let h = createHistory(start);
    for (let seed = 2; seed < HISTORY_LIMIT + 20; seed++) h = push(h, { seed, density: 60 });
    expect(h.past).toHaveLength(HISTORY_LIMIT);
  });

  it("does nothing when there is nothing to undo", () => {
    const h = createHistory(start);
    expect(undo(h)).toBe(h);
  });
});
