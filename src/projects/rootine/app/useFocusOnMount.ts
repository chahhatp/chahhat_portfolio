import { useEffect, type RefObject } from "react";

/**
 * Moves focus to `ref` when a view opens inside the phone, so keyboard and screen-reader
 * users land on the new view's heading. Off for the first view, so the page load doesn't
 * pull focus into the prototype. Each view mounts fresh, so this runs once per opening.
 */
export function useFocusOnMount(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    if (enabled) ref.current?.focus();
  }, [ref, enabled]);
}
