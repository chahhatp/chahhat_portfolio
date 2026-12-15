import { describe, expect, it } from "vitest";
import {
  RECRUITER_KEY,
  isRecruiterLink,
  readRecruiterMode,
  writeRecruiterMode,
  type ModeStorage,
} from "./recruiterStorage";

function memoryStorage(): ModeStorage & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
}

const blocked: ModeStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

describe("recruiter mode storage", () => {
  it("is off by default", () => {
    expect(readRecruiterMode(memoryStorage())).toBe(false);
    expect(readRecruiterMode(undefined)).toBe(false);
  });

  it("round-trips the mode", () => {
    const storage = memoryStorage();
    writeRecruiterMode(storage, true);
    expect(storage.data.get(RECRUITER_KEY)).toBe("true");
    expect(readRecruiterMode(storage)).toBe(true);
    writeRecruiterMode(storage, false);
    expect(readRecruiterMode(storage)).toBe(false);
  });

  it("survives blocked storage", () => {
    expect(readRecruiterMode(blocked)).toBe(false);
    expect(() => writeRecruiterMode(blocked, true)).not.toThrow();
  });
});

describe("isRecruiterLink", () => {
  it("matches only ?mode=recruiter", () => {
    expect(isRecruiterLink(new URLSearchParams("mode=recruiter"))).toBe(true);
    expect(isRecruiterLink(new URLSearchParams("mode=recruiter&cursor=frog"))).toBe(true);
    expect(isRecruiterLink(new URLSearchParams("mode=other"))).toBe(false);
    expect(isRecruiterLink(new URLSearchParams(""))).toBe(false);
  });
});
