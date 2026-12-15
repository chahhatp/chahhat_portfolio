/**
 * DOM markers the creatures read. Spread a marker onto an element to opt it
 * in, e.g. `<div {...AVOID_MARKER}>`; the overlay finds it with the selector.
 */

/** Text cards: creatures steer around them and fade to 40% over them. */
export const AVOID_MARKER = { "data-creature-avoid": "" } as const;
export const AVOID_SELECTOR = "[data-creature-avoid]";

/** The meadow band: butterflies land on its flower heads. */
export const MEADOW_PERCH_MARKER = { "data-creature-perch": "meadow" } as const;
export const MEADOW_PERCH_SELECTOR = '[data-creature-perch="meadow"]';
