import { content } from "@/content";

export const SHIRTY_SLUG = "ecommerce-brand";

const found = content.projects.find((p) => p.slug === SHIRTY_SLUG);
if (!found?.brand)
  throw new Error(`No Keep It Shirty project in content.ts with slug "${SHIRTY_SLUG}"`);

/** The E-commerce brand entry in content.ts, with its brand name. */
export const shirtyProject = { ...found, brand: found.brand };
