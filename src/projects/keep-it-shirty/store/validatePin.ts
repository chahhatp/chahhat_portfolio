/** Why a PIN code was refused; each reason has its own message in content.ts. */
export type PinError =
  | { kind: "empty" }
  | { kind: "notDigits" }
  | { kind: "tooShort"; count: number }
  | { kind: "tooLong"; count: number }
  | { kind: "leadingZero" };

export const PIN_LENGTH = 6;

/**
 * Checks an Indian PIN code: exactly 6 digits, and the first digit is 1–9.
 * Spaces are ignored, so "411 001" is fine. Returns null when it is valid,
 * otherwise the specific reason, so the error message can say what's missing.
 */
export function validatePin(input: string): PinError | null {
  const value = input.replace(/\s+/g, "");
  if (value === "") return { kind: "empty" };
  if (!/^\d+$/.test(value)) return { kind: "notDigits" };
  if (value.length < PIN_LENGTH) return { kind: "tooShort", count: value.length };
  if (value.length > PIN_LENGTH) return { kind: "tooLong", count: value.length };
  if (value.startsWith("0")) return { kind: "leadingZero" };
  return null;
}
