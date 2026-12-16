import { useState } from "react";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { ColourSwatch } from "./ColourSwatch";
import { Shirt } from "./Shirt";
import { SHIRT_ORDER, type ShirtColour } from "./tokens";

const copy = content.shirty.playground;

type Extra = "inseam" | "collarUp" | "buttonOpen" | "tote";
const EXTRAS: readonly { key: Extra; label: string }[] = [
  { key: "inseam", label: copy.peek },
  { key: "collarUp", label: copy.collar },
  { key: "buttonOpen", label: copy.button },
  { key: "tote", label: copy.tote },
];

/** Plain-language description of the shirt as drawn, for screen readers. */
function describe(colour: ShirtColour, on: Record<Extra, boolean>): string {
  const parts = [content.shirty.colours[colour]];
  if (on.collarUp) parts.push(copy.artCollar);
  if (on.buttonOpen) parts.push(copy.artButton);
  if (on.inseam) parts.push(copy.artInseam);
  const shirt = parts.join(", ");
  return on.tote ? `${shirt}, ${copy.artTote}` : shirt;
}

/** Hero toy (spec §10): six colours, collar, top button, inseam peek and the tote. */
export function ShirtPlayground() {
  const [colour, setColour] = useState<ShirtColour>("heartPink");
  const [on, setOn] = useState<Record<Extra, boolean>>({
    inseam: false,
    collarUp: false,
    buttonOpen: false,
    tote: false,
  });

  return (
    <section
      aria-label={copy.title}
      className="rounded-[34px] bg-primary p-[21px] text-primary-foreground md:p-[34px]"
    >
      <h2 className="text-center font-heading text-[26px] font-bold">{copy.title}</h2>
      <Shirt
        colour={colour}
        {...on}
        label={describe(colour, on)}
        className="mx-auto mt-[13px] max-w-[360px]"
      />
      <p className="mt-[13px] text-center text-sm font-semibold">{copy.hint}</p>
      <div className="mt-[21px] rounded-[21px] bg-card p-[13px] text-card-foreground md:p-[21px]">
        <ToggleGroup
          type="single"
          value={colour}
          onValueChange={(value) => value && setColour(value as ShirtColour)}
          aria-label={copy.colourLabel}
          spacing={2}
          className="flex w-full flex-wrap justify-center"
        >
          {SHIRT_ORDER.map((key) => (
            <ToggleGroupItem
              key={key}
              value={key}
              variant="pill"
              className="gap-2 px-3 font-medium"
            >
              <ColourSwatch colour={key} />
              {content.shirty.colours[key]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="mt-[13px] flex flex-wrap justify-center gap-2">
          {EXTRAS.map(({ key, label }) => (
            <Toggle
              key={key}
              variant="pill"
              pressed={on[key]}
              onPressedChange={(pressed) => setOn((prev) => ({ ...prev, [key]: pressed }))}
              className="data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary/90"
            >
              {label}
            </Toggle>
          ))}
        </div>
      </div>
    </section>
  );
}
