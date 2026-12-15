import type { ReactNode } from "react";
import { content } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { ButtonStates, SegmentedStates, TextFieldStates } from "./StateDemos";
import { STUDIO_CARD } from "./studioStyles";

const copy = content.posterStudio.designSystem;

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className={STUDIO_CARD}>
      <h3 className="mb-4 text-sm font-medium">{title}</h3>
      {children}
    </li>
  );
}

const SWATCHES = ["bg-primary", "bg-highlight", "bg-background", "bg-card"];

/**
 * Component states, drawn with the same components the tool uses. The demos
 * are `inert`: they show states, so they shouldn't take focus or clicks.
 */
export function DesignSystemSection() {
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <ul className="grid gap-5 md:grid-cols-3">
        <Panel title={copy.button.title}>
          <div inert>
            <ButtonStates />
          </div>
        </Panel>
        <Panel title={copy.segmented.title}>
          <div inert>
            <SegmentedStates />
          </div>
        </Panel>
        <Panel title={copy.textField.title}>
          <div inert>
            <TextFieldStates />
          </div>
        </Panel>
        <li className="rounded-lg border border-foreground bg-foreground p-5 text-background md:p-6">
          <h3 className="mb-4 text-sm font-medium">{copy.tokens.title}</h3>
          <div aria-hidden="true" className="flex gap-2">
            {SWATCHES.map((swatch) => (
              <span key={swatch} className={`h-9 flex-1 rounded-sm ${swatch}`} />
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed">{copy.tokens.note}</p>
        </li>
      </ul>
    </section>
  );
}
