/**
 * Undo history for poster settings. Live edits (`preview`) change what is
 * shown without making an undo step; `commit` turns them into one. That way
 * dragging the density slider is one step, not a hundred.
 */
export interface History<T extends object> {
  readonly past: readonly T[];
  /** The last committed value. */
  readonly saved: T;
  /** What is shown now; differs from `saved` while an edit is in progress. */
  readonly present: T;
}

export const HISTORY_LIMIT = 50;

function shallowEqual<T extends object>(a: T, b: T): boolean {
  const keys = Object.keys(a) as (keyof T)[];
  return keys.length === Object.keys(b).length && keys.every((key) => Object.is(a[key], b[key]));
}

export function createHistory<T extends object>(initial: T): History<T> {
  return { past: [], saved: initial, present: initial };
}

/** Shows a value without making an undo step yet. */
export function preview<T extends object>(history: History<T>, next: T): History<T> {
  return { ...history, present: next };
}

/** Makes the shown value an undo step, if it changed. */
export function commit<T extends object>(history: History<T>): History<T> {
  if (shallowEqual(history.present, history.saved)) return history;
  const past = [...history.past, history.saved].slice(-HISTORY_LIMIT);
  return { past, saved: history.present, present: history.present };
}

/** Preview + commit in one: a discrete change such as a toggle or Shuffle. */
export function push<T extends object>(history: History<T>, next: T): History<T> {
  return commit(preview(history, next));
}

export function canUndo<T extends object>(history: History<T>): boolean {
  return history.past.length > 0 || !shallowEqual(history.present, history.saved);
}

/** Drops an edit in progress, or else goes back one committed step. */
export function undo<T extends object>(history: History<T>): History<T> {
  if (!shallowEqual(history.present, history.saved)) {
    return { ...history, present: history.saved };
  }
  const previous = history.past.at(-1);
  if (!previous) return history;
  return { past: history.past.slice(0, -1), saved: previous, present: previous };
}
