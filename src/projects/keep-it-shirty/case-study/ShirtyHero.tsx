import { Badge } from "@/components/ui/badge";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { isPlaceholder } from "@/lib/placeholder";
import { HeartMark } from "../HeartMark";
import { ShirtPlayground } from "../ShirtPlayground";
import { EYEBROW } from "./styles";

const copy = content.shirty;

/** Hero: heart mark, brand name, tagline, intro, fact chips and the shirt playground. */
export function ShirtyHero({ brand, timeline }: { brand: string; timeline: string }) {
  const chips = [copy.chips.role, copy.chips.tools, copy.chips.team];
  // The timeline chip waits until content.ts has real dates.
  if (!isPlaceholder(timeline)) chips.push(fill(copy.chips.timeline, { timeline }));
  return (
    <header className="grid items-center gap-[34px] lg:grid-cols-2 lg:gap-[55px]">
      <div>
        <HeartMark className="w-[89px] md:w-[130px]" />
        <p className={`${EYEBROW} mt-[34px]`}>{copy.eyebrow}</p>
        <h1 className="mt-[13px] font-heading text-[42px] leading-none font-black md:text-[68px]">
          {brand}
        </h1>
        <p className="mt-[21px] font-heading text-[26px] leading-tight font-bold text-pink-ink">
          {copy.tagline}
        </p>
        <p className="mt-[21px] max-w-[60ch] text-lg leading-relaxed">{copy.intro}</p>
        <ul className="mt-[21px] flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li key={chip}>
              <Badge
                variant="chip"
                className="border-2 border-foreground bg-transparent px-[13px] py-[8px] text-sm"
              >
                {chip}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
      <ShirtPlayground />
    </header>
  );
}
