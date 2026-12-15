/** A content value still waiting for real data, written as `[like this]` (see CLAUDE.md). */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}
