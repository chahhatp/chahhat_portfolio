/**
 * One requestAnimationFrame loop shared by every animated canvas (sky,
 * meadow, garden, creatures and their petals), so the page asks the browser
 * for one callback per frame however many canvases are running.
 *
 * The loop only runs while something is subscribed: each canvas unsubscribes
 * when it is off screen, the tab is hidden or it is drawing a still frame.
 */
export type FrameCallback = (now: number) => void;

export interface FrameLoop {
  /** Calls `callback` once per display frame until the returned function is called. */
  subscribe(callback: FrameCallback): () => void;
}

interface FrameScheduler {
  request(callback: FrameRequestCallback): number;
  cancel(id: number): void;
}

// Looked up on each call, so tests can stub the globals after import.
const browserScheduler: FrameScheduler = {
  request: (callback) => requestAnimationFrame(callback),
  cancel: (id) => cancelAnimationFrame(id),
};

export function createFrameLoop(scheduler: FrameScheduler = browserScheduler): FrameLoop {
  const subscribers = new Set<FrameCallback>();
  // Reused every frame: a snapshot, so callbacks can (un)subscribe while it runs.
  const running: FrameCallback[] = [];
  let frameId = 0;

  const tick = (now: number) => {
    frameId = 0;
    running.length = 0;
    subscribers.forEach((callback) => running.push(callback));
    for (const callback of running) {
      // Skip anything an earlier callback in this frame unsubscribed.
      if (subscribers.has(callback)) callback(now);
    }
    running.length = 0;
    if (subscribers.size > 0 && frameId === 0) frameId = scheduler.request(tick);
  };

  return {
    subscribe(callback) {
      subscribers.add(callback);
      if (frameId === 0) frameId = scheduler.request(tick);
      return () => {
        subscribers.delete(callback);
        if (subscribers.size === 0 && frameId !== 0) {
          scheduler.cancel(frameId);
          frameId = 0;
        }
      };
    },
  };
}

/** The page's shared loop. */
export const frameLoop = createFrameLoop();
