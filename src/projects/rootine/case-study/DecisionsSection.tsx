import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";

const copy = content.rootine.decisions;

/** Four small decisions. */
export function DecisionsSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {copy.items.map((item) => (
          <li key={item.title} className="glass rounded-2xl p-5">
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
