import type { ReactNode } from "react";

/** One labelled block in a theme panel of the dev gallery. */
export function Sample({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h4 className="font-heading text-lg font-bold">{title}</h4>
      {children}
    </section>
  );
}
