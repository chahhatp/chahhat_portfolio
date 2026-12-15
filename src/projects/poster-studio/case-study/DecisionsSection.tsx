import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";

const copy = content.posterStudio.decisions;

/** The five design decisions, numbered 01–05. */
export function DecisionsSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {copy.items.map((item, i) => (
          <li key={item.title} className="border-t-2 border-foreground pt-3">
            <p aria-hidden="true" className="font-code text-xs text-primary">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-medium">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
