/** Page scroll as a fraction: 0 at the top, 1 at the bottom; 0 when the page can't scroll. */
export function scrollProgress(scrollY: number, documentHeight: number, viewportHeight: number) {
  const scrollable = documentHeight - viewportHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / scrollable));
}
