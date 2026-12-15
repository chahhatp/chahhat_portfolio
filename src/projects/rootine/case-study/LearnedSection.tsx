import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { GLASS_CARD } from "./styles";

const copy = content.rootine.learned;

export function LearnedSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ul className="grid gap-5 md:grid-cols-3">
        {copy.items.map((item) => (
          <li key={item.title} className={GLASS_CARD}>
            <h3 className="font-heading text-3xl leading-none">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
