import { describe, expect, it } from "vitest";
import { readFlag, writeFlag, type FlagStorage } from "./storageFlag";

function memoryStorage(): FlagStorage {
  const values = new Map<string, string>();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
  };
}

const blocked: FlagStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

describe("storage flags", () => {
  it("round-trips true and false", () => {
    const storage = memoryStorage();
    expect(readFlag(storage, "k")).toBe(false);
    writeFlag(storage, "k", true);
    expect(readFlag(storage, "k")).toBe(true);
    writeFlag(storage, "k", false);
    expect(readFlag(storage, "k")).toBe(false);
  });

  it("reads false and writes nothing without storage or when it is blocked", () => {
    expect(readFlag(undefined, "k")).toBe(false);
    expect(readFlag(blocked, "k")).toBe(false);
    expect(() => writeFlag(undefined, "k", true)).not.toThrow();
    expect(() => writeFlag(blocked, "k", true)).not.toThrow();
  });
});
