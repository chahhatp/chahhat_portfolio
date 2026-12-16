/** Sizes on the product page, smallest first. */
export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export type Size = (typeof SIZES)[number];

/** How the shopper likes a shirt to sit. */
export type Fit = "relaxed" | "roomy";

export interface SizePick {
  size: Size;
  /** True when we picked one size up from the usual size. */
  sizedUp: boolean;
  /** True when "extra roomy" wanted a size that is sold out, so we stayed lower. */
  capped: boolean;
}

/**
 * The size finder: the shirts are already cut loose, so "Relaxed" means your
 * usual size and "Extra roomy" means one size up. Never picks a sold-out size:
 * if the size up is sold out (or doesn't exist) it keeps the usual size.
 * Returns null if the usual size itself is sold out.
 */
export function findSize(usual: Size, fit: Fit, inStock: readonly Size[]): SizePick | null {
  if (!inStock.includes(usual)) return null;
  if (fit === "relaxed") return { size: usual, sizedUp: false, capped: false };
  const up = SIZES[SIZES.indexOf(usual) + 1];
  if (up && inStock.includes(up)) return { size: up, sizedUp: true, capped: false };
  return { size: usual, sizedUp: false, capped: true };
}

/** Stock on the demo product page: everything except XXL, which shows as sold out. */
export const IN_STOCK: readonly Size[] = ["XS", "S", "M", "L", "XL"];
