import { content } from "@/content";
import { cn } from "@/lib/utils";
import { EYEBROW } from "./styles";

/** White, blush, forest: the three brief cards (problem / idea / who it's for). */
const TONES = [
  "bg-card",
  "bg-blush",
  "border-forest bg-forest text-cream [&_p:first-child]:text-tint-3",
];

export function BriefSection() {
  return (
    <section aria-label={content.shirty.brief.map((b) => b.eyebrow).join(", ")}>
      <ul className="grid gap-[21px] md:grid-cols-3">
        {content.shirty.brief.map((card, i) => (
          <li
            key={card.title}
            className={cn("rounded-[21px] border-2 border-foreground p-[34px]", TONES[i])}
          >
            <p className={EYEBROW}>{card.eyebrow}</p>
            <h2 className="mt-[13px] font-heading text-[26px] leading-tight font-bold">
              {card.title}
            </h2>
            <p className="mt-[13px] leading-relaxed">{card.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
