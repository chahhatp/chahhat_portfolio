import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no ResizeObserver; Radix (Slider, Switch) measures elements with it.
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub;

afterEach(() => {
  cleanup();
});

// jsdom has no canvas backend; returning null lets canvas components bail out
// quietly instead of logging "Not implemented" errors.
Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  configurable: true,
  value: () => null,
});

// jsdom doesn't implement scrolling; ScrollRestoration and "Skip to work" call these.
window.scrollTo = () => {};
