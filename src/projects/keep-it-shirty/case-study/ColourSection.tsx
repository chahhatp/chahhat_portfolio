import { content } from "@/content";
import { cn } from "@/lib/utils";
import { AREA_SPLIT, PINK_TINTS } from "../tokens";
import { ColourWheel } from "./ColourWheel";
import { SectionHeading } from "./SectionHeading";

const copy = content.shirty.colour;
const SWATCH_FILLS = ["bg-heart", "bg-forest", "bg-tangerine", "bg-cream"];

/** The four area shares; width comes from AREA_SPLIT, so the bar is to scale. */
const AREAS = [
  { key: "cream", share: AREA_SPLIT.cream, className: "bg-cream text-forest" },
  { key: "pink", share: AREA_SPLIT.pink, className: "bg-heart text-white" },
  { key: "forest", share: AREA_SPLIT.forest, className: "bg-forest text-white justify-center" },
  { key: "tangerine", share: AREA_SPLIT.tangerine, className: "bg-tangerine text-transparent" },
] as const;

export function ColourSection() {
  return (
    <section aria-labelledby="colour-title">
      <SectionHeading id="colour-title" eyebrow={copy.eyebrow} title={copy.title} />
      <div className="grid gap-[34px] lg:grid-cols-[1fr_2.4fr]">
        <ColourWheel />
        <div>
          <ul className="grid grid-cols-2 gap-[13px] md:grid-cols-4">
            {copy.swatches.map((swatch, i) => (
              <li key={swatch.name}>
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-[89px] rounded-[13px] border-2 border-foreground",
                    SWATCH_FILLS[i],
                  )}
                />
                <p className="mt-[8px] text-sm font-semibold">{swatch.name}</p>
                <p className="text-xs text-muted-foreground">{swatch.note}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-[34px] text-sm font-semibold">{copy.areaTitle}</h3>
          <div className="mt-[13px] flex h-[55px] overflow-hidden rounded-[13px] border-2 border-foreground text-xs font-semibold md:text-sm">
            {AREAS.map((area) => (
              <span
                key={area.key}
                className={cn(
                  "flex min-w-0 items-center overflow-hidden px-[8px] whitespace-nowrap md:px-[13px]",
                  area.className,
                )}
                style={{ width: `${area.share}%` }}
              >
                {area.key === "tangerine" ? (
                  <span className="sr-only">{copy.area.tangerine}</span>
                ) : (
                  copy.area[area.key]
                )}
              </span>
            ))}
          </div>
          <p className="mt-[8px] text-xs text-muted-foreground">{copy.areaNote}</p>
          <h3 className="mt-[34px] text-sm font-semibold">{copy.tintsTitle}</h3>
          <ul className="mt-[13px] grid grid-cols-5 gap-[8px] md:gap-[13px]">
            {PINK_TINTS.map((tint) => (
              <li key={tint}>
                {/* Labels sit under the tiles: no text colour reads at 4.5:1 on the middle tints. */}
                <span
                  aria-hidden="true"
                  className="block h-[55px] rounded-[13px]"
                  style={{ background: tint }}
                />
                <p className="mt-[8px] text-[10px] font-semibold md:text-xs">{tint.slice(1)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
