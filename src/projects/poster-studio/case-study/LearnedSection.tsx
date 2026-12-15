import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { STUDIO_CARD } from "./studioStyles";

const copy = content.posterStudio.learned;

export function LearnedSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-3">
        {copy.items.map((item) => (
          <li key={item.title} className={STUDIO_CARD}>
            <h3 className="font-heading text-2xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
