import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { SLOT } from "./styles";

const copy = content.shirty.packaging;
/** Three square packaging slots in tints, then two taller social slots. */
const TONES = ["bg-blush", "bg-card", "bg-tint-3", "bg-blush aspect-[4/5]", "bg-card aspect-[4/5]"];

export function PackagingSection() {
  return (
    <section aria-labelledby="packaging-title">
      <SectionHeading id="packaging-title" eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid grid-cols-2 items-start gap-[13px] md:grid-cols-5">
        {copy.slots.map((slot, i) => (
          <li key={slot} className={cn(SLOT, "aspect-square border-solid", TONES[i])}>
            {slot}
          </li>
        ))}
      </ul>
    </section>
  );
}
