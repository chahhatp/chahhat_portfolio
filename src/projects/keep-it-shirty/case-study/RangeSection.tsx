import { content } from "@/content";
import { cn } from "@/lib/utils";
import { Shirt } from "../Shirt";
import type { ShirtLook } from "../Shirt";
import { SectionHeading } from "./SectionHeading";

const copy = content.shirty.range;

/** Card grounds left to right: blush, a deeper tint, forest, white (art panel tinted cream). */
const TONES = [
  { card: "bg-blush", slot: "bg-card" },
  { card: "bg-tint-3", slot: "bg-card" },
  { card: "bg-forest text-cream", slot: "bg-card" },
  { card: "bg-card", slot: "bg-cream" },
];

/** The shirt drawn for each line of the range; the last card shows it with the tote. */
const LOOKS: readonly ShirtLook[] = [
  { colour: "heartPink" },
  { colour: "pinkStripe" },
  { colour: "cottonWhite", collarUp: true },
  { colour: "blush", tote: true },
];

export function RangeSection() {
  return (
    <section aria-labelledby="range-title">
      <SectionHeading id="range-title" eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-[21px] sm:grid-cols-2 lg:grid-cols-4">
        {copy.items.map((item, i) => (
          <li
            key={item.name}
            className={cn("rounded-[21px] border-2 border-foreground p-[21px]", TONES[i].card)}
          >
            <div
              className={cn(
                "flex aspect-[4/5] items-center justify-center rounded-[13px] p-[13px]",
                TONES[i].slot,
              )}
            >
              <Shirt {...LOOKS[i]} />
            </div>
            <h3 className="mt-[13px] font-heading text-[26px] font-bold">{item.name}</h3>
            <p className="mt-[8px] text-sm leading-relaxed">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
