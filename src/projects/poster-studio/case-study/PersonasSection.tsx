import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { STUDIO_CARD } from "./styles";

const copy = content.posterStudio.personas;

/** The two people the tool is designed for. */
export function PersonasSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-2">
        {copy.items.map((persona) => (
          <li key={persona.name} className={STUDIO_CARD}>
            <h3 className="font-heading text-2xl font-bold">{persona.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{persona.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
