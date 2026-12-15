import { useCallback, useState } from "react";
import { readNormalCursor, writeNormalCursor } from "./cursorPrefs";

const storage = () => (typeof window === "undefined" ? undefined : window.localStorage);

/** The "Normal cursor" switch, remembered across visits. */
export function useNormalCursor(): [boolean, (normal: boolean) => void] {
  const [normal, setNormal] = useState(() => readNormalCursor(storage()));
  const update = useCallback((next: boolean) => {
    setNormal(next);
    writeNormalCursor(storage(), next);
  }, []);
  return [normal, update];
}
