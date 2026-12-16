import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { CARD } from "./styles";

const copy = content.shirty.learned;

export function LearnedSection() {
  return (
    <section aria-labelledby="learned-title">
      <SectionHeading id="learned-title" eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-[21px] md:grid-cols-3">
        {copy.items.map((item) => (
          <li key={item.title} className={CARD}>
            <h3 className="font-heading text-[26px] leading-tight font-bold">{item.title}</h3>
            <p className="mt-[13px] text-sm leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
