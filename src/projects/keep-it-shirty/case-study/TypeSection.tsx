import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SPACING } from "../tokens";
import { CARD, EYEBROW } from "./styles";

const copy = content.shirty.type;

/** Type specimen at 110 · 68 · 42 · 26 (shrunk on phones), then the body size. */
const SAMPLE_SIZES = [
  "text-[68px] md:text-[110px]",
  "text-[42px] md:text-[68px]",
  "text-[26px] md:text-[42px]",
  "text-[21px] md:text-[26px]",
];

export function TypeSection() {
  return (
    <section
      aria-label={`${copy.eyebrow}, ${copy.spacingEyebrow}`}
      className="grid gap-[34px] lg:grid-cols-[1.6fr_1fr]"
    >
      <div className={cn(CARD, "overflow-hidden")}>
        <h2 className={EYEBROW}>{copy.eyebrow}</h2>
        <div aria-hidden="true" className="mt-[21px] font-heading leading-[1.05] font-black">
          {copy.samples.map((sample, i) => (
            <p key={sample} className={cn(SAMPLE_SIZES[i], i > 1 && "font-bold")}>
              {sample}
            </p>
          ))}
        </div>
        <p className="mt-[13px] text-base leading-relaxed">{copy.body}</p>
        <p className="text-base">{copy.sizes}</p>
      </div>
      <div className="rounded-[34px] bg-forest p-[34px] text-cream">
        <h2 className={`${EYEBROW} text-tint-3`}>{copy.spacingEyebrow}</h2>
        <ul className="mt-[21px] space-y-[13px]">
          {SPACING.map((space) => (
            <li key={space} className="flex items-center gap-[13px] text-sm">
              <span
                aria-hidden="true"
                className="h-[21px] rounded-[2px] bg-heart"
                style={{ width: space }}
              />
              {space}
            </li>
          ))}
        </ul>
        <p className="mt-[21px] leading-relaxed">{copy.spacingNote}</p>
      </div>
    </section>
  );
}
