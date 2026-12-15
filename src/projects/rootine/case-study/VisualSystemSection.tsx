import { content } from "@/content";
import { cn } from "@/lib/utils";
import { palette, type Swatch } from "../tokens";
import { SectionHeading } from "./SectionHeading";
import { EYEBROW, GLASS_CARD } from "./styles";

const copy = content.rootine.visual;

function isSwatch(key: string): key is Swatch {
  return key in palette;
}

/** Eight swatches, the glass recipe, the readability rule and the type pairing. */
export function VisualSystemSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className={GLASS_CARD}>
          <h3 className="font-semibold">{copy.swatchesTitle}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {copy.swatches.map((swatch) => {
              if (!isSwatch(swatch.key)) return null;
              const hex = palette[swatch.key];
              return (
                <li key={swatch.key}>
                  <div
                    aria-hidden="true"
                    className="h-16 rounded-xl border border-border"
                    style={{ backgroundColor: hex }}
                  />
                  <p className="mt-2 text-sm font-semibold">{swatch.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {hex}
                    {swatch.role && ` · ${swatch.role}`}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <div className="glass-light rounded-[var(--radius)] p-5 md:p-7">
            <h3 className={cn(EYEBROW, "text-leaf")}>{copy.recipe.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{copy.recipe.body}</p>
          </div>
          <div className={GLASS_CARD}>
            <h3 className={EYEBROW}>{copy.readable.title}</h3>
            <p className="mt-3 text-sm leading-relaxed">{copy.readable.body}</p>
          </div>
          <div className={GLASS_CARD}>
            <p className="font-heading text-4xl leading-none">{copy.type.title}</p>
            <p className="mt-2 text-sm">{copy.type.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
