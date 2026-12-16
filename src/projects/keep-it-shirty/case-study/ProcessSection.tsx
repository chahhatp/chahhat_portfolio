import { ArrowRight } from "lucide-react";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { CARD } from "./styles";

const copy = content.shirty.process;

/** Journey chips; "Which size?" is the worry (blush) and the doorstep the goal (pink). */
const CHIP_TONES: Record<number, string> = { 2: "bg-blush", 5: "border-heart bg-heart text-white" };

export function ProcessSection() {
  return (
    <section aria-labelledby="process-title">
      <SectionHeading id="process-title" eyebrow={copy.eyebrow} title={copy.title} />
      <ol aria-label={copy.journeyLabel} className="flex flex-wrap items-center gap-[8px]">
        {copy.journey.map((stop, i) => (
          <li key={stop} className="flex items-center gap-[8px]">
            <span
              className={cn(
                "rounded-full border-2 border-foreground bg-card px-[13px] py-[8px] font-semibold",
                CHIP_TONES[i],
              )}
            >
              {stop}
            </span>
            {i < copy.journey.length - 1 && <ArrowRight aria-hidden="true" className="size-4" />}
          </li>
        ))}
      </ol>
      <ul className="mt-[21px] grid gap-[21px] sm:grid-cols-2 lg:grid-cols-4">
        {copy.decisions.map((d) => (
          <li key={d.title} className={CARD}>
            <h3 className="font-semibold">{d.title}</h3>
            <p className="mt-[13px] text-sm leading-relaxed">{d.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
