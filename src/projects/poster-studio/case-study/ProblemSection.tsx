import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { STUDIO_CARD } from "./studioStyles";

const copy = content.posterStudio.problem;

/** What I saw, research and the goal; the goal card is highlighted. */
export function ProblemSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-5 md:grid-cols-3">
        {copy.cards.map((card, i) => (
          <li
            key={card.title}
            className={cn(STUDIO_CARD, i === copy.cards.length - 1 && "bg-highlight")}
          >
            <h3 className="font-medium">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{card.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
