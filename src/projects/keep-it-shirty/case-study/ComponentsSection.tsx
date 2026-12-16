import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { CARD } from "./styles";

const copy = content.shirty.components;

/** Static pictures of the chip states, so each one is visible at once. */
const CHIP_STATES = [
  { label: "M", className: "border-foreground bg-card" },
  { label: "M", className: "border-foreground bg-foreground text-background" },
  { label: "M", className: "border-foreground bg-card ring-2 ring-foreground ring-offset-2" },
  { label: "XXL", className: "border-dashed border-muted-foreground bg-muted line-through" },
];
const BUTTON_STATES = [
  "bg-primary text-primary-foreground",
  "bg-pink-ink text-white",
  "bg-muted text-muted-foreground",
];

/** Store components: size chip and primary button states, plus a field in its error state. */
export function ComponentsSection() {
  return (
    <section aria-labelledby="components-title">
      <SectionHeading id="components-title" eyebrow={copy.eyebrow} />
      <div className="grid gap-[21px] md:grid-cols-2">
        <div className={CARD}>
          <h3 className="font-semibold">{copy.chip}</h3>
          <ul className="mt-[13px] flex flex-wrap gap-[13px]">
            {CHIP_STATES.map((chip, i) => (
              <li key={copy.chipStates[i]} className="flex flex-col items-center gap-[8px] text-xs">
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-11 items-center justify-center rounded-[13px] border-2 text-sm font-semibold",
                    chip.className,
                  )}
                >
                  {chip.label}
                </span>
                {copy.chipStates[i]}
              </li>
            ))}
          </ul>
        </div>
        <div className={CARD}>
          <h3 className="font-semibold">{copy.button}</h3>
          <ul className="mt-[13px] flex flex-wrap gap-[8px]">
            {copy.buttonStates.map((state, i) => (
              <li
                key={state}
                className={cn(
                  "rounded-full px-[21px] py-[8px] text-sm font-semibold",
                  BUTTON_STATES[i],
                )}
              >
                {state}
              </li>
            ))}
          </ul>
          <p className="mt-[13px] rounded-[13px] border-2 border-destructive px-[13px] py-[8px] text-sm">
            {copy.fieldExample} ·{" "}
            <span className="font-semibold text-destructive">{copy.fieldError}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
