/** Fills `{key}` slots in a content.ts template: fill("Water {name}", { name: "Fern" }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, key: string) =>
    key in values ? String(values[key]) : slot,
  );
}
