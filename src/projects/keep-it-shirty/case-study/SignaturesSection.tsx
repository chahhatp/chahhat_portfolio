import { content } from "@/content";
import { cn } from "@/lib/utils";
import { HeartMark } from "../HeartMark";
import { PALETTE } from "../tokens";

const copy = content.shirty.signatures;
const TONES = ["border-heart bg-heart text-white", "bg-card", "bg-tangerine text-forest"];

/** Three brand signatures; the inseam heart card carries the mark. Forest on tangerine is 4.3:1, so that card uses large bold text (3:1 rule). */
export function SignaturesSection() {
  return (
    <section aria-labelledby="signatures-title">
      <h2 id="signatures-title" className="sr-only">
        {copy.label}
      </h2>
      <ul className="grid gap-[21px] md:grid-cols-3">
        {copy.items.map((item, i) => (
          <li
            key={item.title}
            className={cn("rounded-[21px] border-2 border-foreground p-[34px]", TONES[i])}
          >
            {i === 0 && (
              <HeartMark className="mb-[21px] w-[89px] text-white" holeColour={PALETTE.heartPink} />
            )}
            <h3 className="font-heading text-[26px] leading-tight font-bold">{item.title}</h3>
            <p className={cn("mt-[13px] leading-relaxed", i === 2 && "text-xl font-bold")}>
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
