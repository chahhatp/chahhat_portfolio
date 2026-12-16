import { ArrowRight } from "lucide-react";
import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";

const copy = content.rootine.flow;

/** Nudge → Today → water → plant page. */
export function FlowSection() {
  const last = copy.steps.length - 1;
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ol className="grid gap-3 md:grid-cols-4 md:gap-8">
        {copy.steps.map((step, i) => (
          <li key={step.title} className="relative glass rounded-2xl p-4">
            <p aria-hidden="true" className="text-xs">
              {i + 1}
            </p>
            <p className="mt-1 font-semibold">{step.title}</p>
            <p className="text-sm text-muted-foreground">{step.note}</p>
            {i < last && (
              <ArrowRight
                aria-hidden="true"
                className="absolute top-1/2 -right-7 hidden size-5 -translate-y-1/2 md:block"
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
