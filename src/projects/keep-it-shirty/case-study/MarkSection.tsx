import { useState } from "react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { HeartMark } from "../HeartMark";
import { shirtyProject } from "../project";
import { PALETTE } from "../tokens";
import { SectionHeading } from "./SectionHeading";
import { CARD } from "./styles";

const copy = content.shirty.mark;
const { brand } = shirtyProject;
const lastSpace = brand.lastIndexOf(" ");

/** Each colourway: tile ground, thread colour, button-hole colour; the app icon nests a pink tile. */
const COLOURWAYS = [
  { tile: "bg-heart", mark: "text-white", holes: PALETTE.heartPink },
  { tile: "bg-forest", mark: "text-heart", holes: PALETTE.forest },
  {
    tile: "bg-card border-2 border-foreground",
    mark: "text-white",
    holes: PALETTE.heartPink,
    icon: true,
  },
  { tile: "bg-blush", mark: "text-forest", holes: PALETTE.cream },
] as const;

export function MarkSection() {
  const [construction, setConstruction] = useState(true);
  return (
    <section aria-labelledby="mark-title">
      <SectionHeading id="mark-title" eyebrow={copy.eyebrow} title={copy.title} />
      <p className="max-w-[62ch] text-lg leading-relaxed">{copy.body}</p>
      <div className="mt-[34px] grid gap-[21px] lg:grid-cols-[3fr_2fr]">
        <figure className={cn(CARD, "flex flex-col items-center")}>
          <HeartMark
            construction={construction}
            label={copy.logo}
            className="w-full max-w-[560px]"
            holeColour={PALETTE.white}
          />
          <Button
            className="mt-[21px] min-h-11 rounded-full font-semibold"
            aria-pressed={construction}
            onClick={() => setConstruction((on) => !on)}
          >
            {construction ? copy.hide : copy.show}
          </Button>
        </figure>
        <div>
          <h3 className="sr-only">{copy.colourways}</h3>
          <ul className="grid grid-cols-2 gap-[21px]">
            {COLOURWAYS.map((way, i) => (
              <li
                key={copy.colourwayNames[i]}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-[21px] p-[21px]",
                  way.tile,
                )}
              >
                <span className="sr-only">{copy.colourwayNames[i]}</span>
                {"icon" in way ? (
                  <span className="flex size-3/5 items-center justify-center rounded-[21px] bg-heart p-[13px]">
                    <HeartMark className={way.mark} holeColour={way.holes} />
                  </span>
                ) : (
                  <HeartMark className={cn("w-4/5", way.mark)} holeColour={way.holes} />
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className={cn(
          CARD,
          "mt-[21px] flex flex-col items-center justify-center gap-[34px] md:flex-row",
        )}
      >
        <h3 className="sr-only">{copy.lockups}</h3>
        <div className="flex items-center gap-[21px]">
          <HeartMark className="w-[89px]" holeColour={PALETTE.white} />
          <p aria-hidden="true" className="font-heading text-[42px] leading-[0.95] font-black">
            {brand.slice(0, lastSpace)}
            <br />
            {brand.slice(lastSpace + 1)}
          </p>
        </div>
        <span aria-hidden="true" className="hidden h-[89px] w-px bg-tint-2 md:block" />
        <div className="text-center">
          <p className="font-heading text-[42px] leading-none font-black">{brand}</p>
          <p className="mt-[8px] text-xs font-semibold tracking-[0.3em] text-pink-ink uppercase">
            {copy.lockupTagline}
          </p>
        </div>
      </div>
    </section>
  );
}
