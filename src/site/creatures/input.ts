import { currentArtScale } from "@/site/art/useArtCanvas";
import { flowerPerches } from "@/site/meadow/meadow";
import { AVOID_SELECTOR, MEADOW_PERCH_SELECTOR } from "./markers";
import type { Rect, Vec } from "./steering";

/**
 * What the creatures react to, kept in one mutable object that the overlay
 * reads every frame (not React state, so input never re-renders anything).
 */
export interface CreatureInput {
  /** Mouse position in viewport px, or null (touch, or the mouse left). */
  pointer: Vec | null;
  /** Taps in page px since the overlay last drained them. */
  readonly taps: Vec[];
  /** Text cards in page px. */
  cards: readonly Rect[];
  /** Landing spots in page px: flower heads and card top edges. */
  perches: readonly Vec[];
  /** Bottom edge of the meadow island in page px (petals fall from here), or null. */
  meadowBottom: number | null;
}

/** Space between perches along a card's top edge, in px. */
const EDGE_PERCH_GAP = 32;
const REFRESH_DEBOUNCE_MS = 200;

function pageRect(el: Element): Rect {
  const r = el.getBoundingClientRect();
  return {
    left: r.left + window.scrollX,
    top: r.top + window.scrollY,
    right: r.right + window.scrollX,
    bottom: r.bottom + window.scrollY,
  };
}

function cardEdgePerches(cards: readonly Rect[]): Vec[] {
  return cards.flatMap((card) => {
    const perches: Vec[] = [];
    for (let x = card.left + EDGE_PERCH_GAP / 2; x < card.right; x += EDGE_PERCH_GAP) {
      perches.push({ x, y: card.top - 4 });
    }
    return perches;
  });
}

const findMeadow = () => document.querySelector<HTMLElement>(MEADOW_PERCH_SELECTOR);

/** Flower heads, rebuilt from the meadow's own seeded layout (no copied data). */
function meadowPerches(meadow: HTMLElement | null): Vec[] {
  if (!meadow) return [];
  const scale = currentArtScale();
  const origin = pageRect(meadow);
  return flowerPerches(Math.ceil(meadow.clientWidth / scale)).map((p) => ({
    x: origin.left + (p.x + 0.5) * scale,
    y: origin.top + p.y * scale,
  }));
}

/**
 * Tracks the mouse, touch taps, text cards and landing spots for the
 * creatures overlay. Call `listen()` to start; it returns the cleanup.
 * Listeners are passive and never stop an event, so nothing here can get in
 * the way of a click.
 */
export function createCreatureInput(): CreatureInput & { listen(): () => void } {
  const input = {
    pointer: null as Vec | null,
    taps: [] as Vec[],
    cards: [] as readonly Rect[],
    perches: [] as readonly Vec[],
    meadowBottom: null as number | null,
    listen,
  };

  function listen() {
    let refreshTimer = 0;

    // Card and meadow positions only change with layout, not with scroll.
    const refresh = () => {
      const meadow = findMeadow();
      input.cards = [...document.querySelectorAll(AVOID_SELECTOR)].map(pageRect);
      input.perches = [...meadowPerches(meadow), ...cardEdgePerches(input.cards)];
      input.meadowBottom = meadow ? pageRect(meadow).bottom : null;
    };
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(refresh, REFRESH_DEBOUNCE_MS);
    };

    const onPointerMove = (e: PointerEvent) => {
      input.pointer = e.pointerType === "touch" ? null : { x: e.clientX, y: e.clientY };
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      input.taps.push({ x: e.clientX + window.scrollX, y: e.clientY + window.scrollY });
    };
    const clearPointer = () => {
      input.pointer = null;
    };

    const layout =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleRefresh);
    layout?.observe(document.body);

    refresh();
    void document.fonts?.ready.then(scheduleRefresh);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("resize", scheduleRefresh);
    window.addEventListener("blur", clearPointer);
    document.documentElement.addEventListener("pointerleave", clearPointer);

    return () => {
      window.clearTimeout(refreshTimer);
      layout?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", scheduleRefresh);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
    };
  }

  return input;
}
