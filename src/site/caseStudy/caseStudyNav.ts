/** Previous / next project for a case study's footer (spec §2b). Pure. */

export interface Neighbours<T> {
  readonly previous: T | null;
  readonly next: T | null;
}

/** Neighbours in list order, without wrapping round; null at either end or for an unknown slug. */
export function neighbours<T extends { slug: string }>(
  projects: readonly T[],
  slug: string,
): Neighbours<T> {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}
