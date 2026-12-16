import { describe, expect, it } from "vitest";
import { content } from "@/content";
import { checkAddress } from "./checkAddress";

const copy = content.shirty.store.address;

describe("checkAddress", () => {
  it("passes a complete address", () => {
    expect(checkAddress({ name: "Asha", street: "12 MG Road", pin: "411 001" })).toEqual({});
  });

  it("names every missing field", () => {
    expect(checkAddress({ name: " ", street: "", pin: "" })).toEqual({
      name: copy.nameError,
      street: copy.streetError,
      pin: copy.errors.empty,
    });
  });

  it("says how many digits a short PIN has", () => {
    expect(checkAddress({ name: "Asha", street: "12 MG Road", pin: "4110" }).pin).toBe(
      "PIN codes have 6 digits. This one has 4.",
    );
  });
});
