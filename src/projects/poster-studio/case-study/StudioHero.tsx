import { Badge } from "@/components/ui/badge";
import { content } from "@/content";
import { GithubLink } from "@/site/caseStudy/GithubLink";
import { EYEBROW } from "./styles";
import { isPlaceholder } from "@/lib/placeholder";

const copy = content.posterStudio;
const labels = content.caseStudy.facts;

export interface StudioFacts {
  readonly title: string;
  readonly role: string;
  readonly timeline: string;
  readonly team: string;
  readonly tools: readonly string[];
}

/** Eyebrow, big title, tagline, intro, the fact chips and the GitHub link. */
export function StudioHero({ project }: { project: StudioFacts }) {
  const facts = [
    [labels.role, project.role],
    [labels.tools, project.tools.join(", ")],
    [labels.team, project.team],
    [labels.timeline, project.timeline],
  ].filter(([, value]) => !isPlaceholder(value)); // hide [placeholders] until content.ts has them

  return (
    <header className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className={EYEBROW}>{copy.eyebrow}</p>
        <h1 className="mt-4 font-heading text-6xl leading-none font-extrabold tracking-tight md:text-8xl">
          {project.title}
        </h1>
        <p className="mt-5 text-2xl">{copy.tagline}</p>
        <p className="mt-4 max-w-[60ch] text-muted-foreground">{copy.intro}</p>
      </div>
      <div className="flex flex-col items-start gap-3">
        <ul className="flex flex-wrap gap-2 md:max-w-xs">
          {facts.map(([label, value]) => (
            <li key={label}>
              <Badge variant="chip" className="whitespace-normal">
                {label}: {value}
              </Badge>
            </li>
          ))}
        </ul>
        <GithubLink
          label={copy.codeLink}
          url={copy.codeUrl}
          buttonClassName="bg-foreground text-background hover:bg-foreground/90"
        />
      </div>
    </header>
  );
}
