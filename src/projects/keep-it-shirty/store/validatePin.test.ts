import { describe, expect, it } from "vitest";
import { validatePin } from "./validatePin";

describe("validatePin", () => {
  it.each(["411001", "110001", " 560 001 "])("accepts %j", (pin) => {
    expect(validatePin(pin)).toBeNull();
  });

  it("asks for a PIN when the field is empty or only spaces", () => {
    expect(validatePin("")).toEqual({ kind: "empty" });
    expect(validatePin("   ")).toEqual({ kind: "empty" });
  });

  it("refuses letters and symbols", () => {
    expect(validatePin("41100a")).toEqual({ kind: "notDigits" });
    expect(validatePin("411-001")).toEqual({ kind: "notDigits" });
  });

  it("says how many digits a short or long PIN has", () => {
    expect(validatePin("4110")).toEqual({ kind: "tooShort", count: 4 });
    expect(validatePin("4110012")).toEqual({ kind: "tooLong", count: 7 });
  });

  it("refuses a PIN that starts with 0", () => {
    expect(validatePin("011001")).toEqual({ kind: "leadingZero" });
  });
});
