import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { STUDIO_CARD } from "./studioStyles";

const copy = content.posterStudio.personas;

/** Two proto-personas, each with a sketch slot and the "confirm with interviews" note. */
export function PersonasSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-2">
        {copy.items.map((persona) => (
          <li key={persona.name} className={`${STUDIO_CARD} flex gap-5`}>
            <div className="flex size-20 shrink-0 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground">
              {copy.sketch}
            </div>
            <div>
              <h3 className="font-heading text-2xl font-bold">{persona.name}</h3>
              <p className="mt-2 text-sm leading-relaxed">{persona.body}</p>
              <p className="mt-3 text-xs text-muted-foreground">{copy.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
