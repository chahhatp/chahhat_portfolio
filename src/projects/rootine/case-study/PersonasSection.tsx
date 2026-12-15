import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { GLASS_CARD } from "./styles";

const copy = content.rootine.personas;

/** Two proto-personas, clearly marked as still to be confirmed. */
export function PersonasSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-2">
        {copy.items.map((persona) => (
          <li key={persona.name} className={`${GLASS_CARD} flex gap-5`}>
            <div
              aria-hidden="true"
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted text-xs"
            >
              {copy.sketch}
            </div>
            <div>
              <h3 className="font-heading text-3xl leading-none">{persona.name}</h3>
              <p className="mt-2 text-sm leading-relaxed">{persona.body}</p>
              <p className="mt-2 text-xs text-muted-foreground">{copy.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
