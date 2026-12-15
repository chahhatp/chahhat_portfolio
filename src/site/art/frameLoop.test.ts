import { describe, expect, it, vi } from "vitest";
import { createFrameLoop } from "./frameLoop";

function fakeScheduler() {
  const frames = new Map<number, FrameRequestCallback>();
  let nextId = 1;
  return {
    frames,
    request: vi.fn((callback: FrameRequestCallback) => {
      frames.set(nextId, callback);
      return nextId++;
    }),
    cancel: vi.fn((id: number) => frames.delete(id)),
    /** Runs the pending frames at `now`. */
    tick(now: number) {
      const pending = [...frames.values()];
      frames.clear();
      pending.forEach((callback) => callback(now));
    },
  };
}

describe("createFrameLoop", () => {
  it("requests one frame however many callbacks are subscribed", () => {
    const scheduler = fakeScheduler();
    const loop = createFrameLoop(scheduler);
    const a = vi.fn();
    const b = vi.fn();
    loop.subscribe(a);
    loop.subscribe(b);
    expect(scheduler.frames.size).toBe(1);
    scheduler.tick(16);
    expect(a).toHaveBeenCalledWith(16);
    expect(b).toHaveBeenCalledWith(16);
    expect(scheduler.frames.size).toBe(1);
  });

  it("stops requesting frames once the last callback leaves", () => {
    const scheduler = fakeScheduler();
    const loop = createFrameLoop(scheduler);
    const stopA = loop.subscribe(vi.fn());
    const stopB = loop.subscribe(vi.fn());
    stopA();
    expect(scheduler.frames.size).toBe(1);
    stopB();
    expect(scheduler.frames.size).toBe(0);
    expect(scheduler.cancel).toHaveBeenCalledTimes(1);
  });

  it("lets a callback unsubscribe itself during a frame", () => {
    const scheduler = fakeScheduler();
    const loop = createFrameLoop(scheduler);
    const once = vi.fn(() => stop());
    const stop = loop.subscribe(once);
    scheduler.tick(16);
    scheduler.tick(32);
    expect(once).toHaveBeenCalledTimes(1);
    expect(scheduler.frames.size).toBe(0);
  });

  it("skips a callback that an earlier one unsubscribed in the same frame", () => {
    const scheduler = fakeScheduler();
    const loop = createFrameLoop(scheduler);
    const second = vi.fn();
    loop.subscribe(() => stopSecond());
    const stopSecond = loop.subscribe(second);
    scheduler.tick(16);
    expect(second).not.toHaveBeenCalled();
  });

  it("runs a callback that re-subscribes during a frame once per frame", () => {
    const scheduler = fakeScheduler();
    const loop = createFrameLoop(scheduler);
    let stop = () => {};
    const restart = vi.fn(() => {
      stop();
      stop = loop.subscribe(restart);
    });
    stop = loop.subscribe(restart);
    scheduler.tick(16);
    expect(restart).toHaveBeenCalledTimes(1);
    scheduler.tick(32);
    expect(restart).toHaveBeenCalledTimes(2);
  });
});
