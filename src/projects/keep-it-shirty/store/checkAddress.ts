import { content } from "@/content";
import { fill } from "@/lib/fill";
import { validatePin, type PinError } from "./validatePin";

const copy = content.shirty.store.address;

export interface Address {
  name: string;
  street: string;
  pin: string;
}

export type Field = keyof Address;
export type Errors = Partial<Record<Field, string>>;

function pinMessage(error: PinError): string {
  return "count" in error
    ? fill(copy.errors[error.kind], { count: error.count })
    : copy.errors[error.kind];
}

/** Checks the form; each message says exactly what's missing. */
export function checkAddress(address: Address): Errors {
  const errors: Errors = {};
  if (!address.name.trim()) errors.name = copy.nameError;
  if (!address.street.trim()) errors.street = copy.streetError;
  const pin = validatePin(address.pin);
  if (pin) errors.pin = pinMessage(pin);
  return errors;
}
