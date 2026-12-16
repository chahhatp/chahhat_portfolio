import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { GLASS_CARD } from "./styles";

const copy = content.rootine.personas;

/** The two people the app is designed for. */
export function PersonasSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-2">
        {copy.items.map((persona) => (
          <li key={persona.name} className={GLASS_CARD}>
            <h3 className="font-heading text-3xl leading-none">{persona.name}</h3>
            <p className="mt-2 text-sm leading-relaxed">{persona.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
