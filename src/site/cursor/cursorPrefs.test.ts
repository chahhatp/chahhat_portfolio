import { describe, expect, it } from "vitest";
import {
  NORMAL_CURSOR_KEY,
  cursorStyleFromParam,
  readNormalCursor,
  writeNormalCursor,
  type PrefStorage,
} from "./cursorPrefs";

function memoryStorage(): PrefStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, v),
  };
}

const blocked: PrefStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

describe("normal cursor preference", () => {
  it("defaults to the custom cursor", () => {
    expect(readNormalCursor(memoryStorage())).toBe(false);
    expect(readNormalCursor(undefined)).toBe(false);
  });

  it("round-trips the choice", () => {
    const storage = memoryStorage();
    writeNormalCursor(storage, true);
    expect(storage.data.get(NORMAL_CURSOR_KEY)).toBe("true");
    expect(readNormalCursor(storage)).toBe(true);
    writeNormalCursor(storage, false);
    expect(readNormalCursor(storage)).toBe(false);
  });

  it("survives blocked storage", () => {
    expect(readNormalCursor(blocked)).toBe(false);
    expect(() => writeNormalCursor(blocked, true)).not.toThrow();
  });
});

describe("cursorStyleFromParam", () => {
  it("picks option B only for ?cursor=frog", () => {
    expect(cursorStyleFromParam("frog")).toBe("frog");
    expect(cursorStyleFromParam(null)).toBe("classic");
    expect(cursorStyleFromParam("bird")).toBe("classic");
  });
});
