import { Badge } from "@/components/ui/badge";
import { content } from "@/content";
import { RootineApp } from "../app/RootineApp";
import { EYEBROW } from "./styles";
import { isPlaceholder } from "@/lib/placeholder";

const copy = content.rootine;
const labels = content.caseStudy.facts;

export interface RootineFacts {
  readonly appName: string;
  readonly role: string;
  readonly timeline: string;
  readonly team: string;
  readonly tools: readonly string[];
}

export const PROTOTYPE_ID = "prototype";

/** Name, tagline, intro, fact chips, and the working phone beside them. */
export function RootineHero({ project }: { project: RootineFacts }) {
  const facts = [
    [labels.role, project.role],
    [labels.tools, project.tools.join(", ")],
    [labels.team, project.team],
    [labels.timeline, project.timeline],
  ].filter(([, value]) => !isPlaceholder(value)); // hide [placeholders] until content.ts has them

  return (
    <header className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p className={EYEBROW}>{copy.eyebrow}</p>
        <h1 className="mt-4 font-heading text-7xl leading-none md:text-9xl">{project.appName}</h1>
        <p className="mt-4 font-heading text-3xl italic">{copy.tagline}</p>
        <p className="mt-4 max-w-[52ch] leading-relaxed">{copy.intro}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {facts.map(([label, value]) => (
            <li key={label}>
              <Badge variant="chip" className="glass rounded-full whitespace-normal">
                {label}: {value}
              </Badge>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm font-semibold">{copy.hint}</p>
      </div>
      <div id={PROTOTYPE_ID} className="scroll-mt-14">
        <RootineApp />
      </div>
    </header>
  );
}
