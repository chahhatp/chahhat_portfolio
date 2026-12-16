import { Badge } from "@/components/ui/badge";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { isPlaceholder } from "@/lib/placeholder";
import { CARD_CLASS } from "./caseStudyStyles";

export interface CaseStudyFacts {
  readonly title: string;
  readonly result: string;
  readonly cover: string;
  readonly coverAlt: string;
  readonly role: string;
  readonly timeline: string;
  readonly team: string;
  readonly tools: readonly string[];
}

const labels = content.caseStudy.facts;

/** Big pixel cover, title, one-line result and Role · Timeline · Team · Tools (spec §2b). */
export function CaseStudyHeader({ project }: { project: CaseStudyFacts }) {
  return (
    <header className={CARD_CLASS}>
      <img
        src={assetUrl(project.cover)}
        alt={project.coverAlt}
        width={320}
        height={180}
        className="h-auto w-full border-4 border-foreground [image-rendering:pixelated]"
      />
      <h1 className="mt-6 font-heading text-4xl font-bold md:text-5xl">{project.title}</h1>
      <p className="mt-3 text-lg font-bold">{project.result}</p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <Fact label={labels.role}>{project.role}</Fact>
        {/* Facts still waiting for real data stay hidden until content.ts has them. */}
        {!isPlaceholder(project.timeline) && (
          <Fact label={labels.timeline}>{project.timeline}</Fact>
        )}
        {!isPlaceholder(project.team) && <Fact label={labels.team}>{project.team}</Fact>}
        <div className="sm:col-span-3">
          <dt className="font-heading text-sm uppercase">{labels.tools}</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <Badge key={tool} variant="chip">
                {tool}
              </Badge>
            ))}
          </dd>
        </div>
      </dl>
    </header>
  );
}

function Fact({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="font-heading text-sm uppercase">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
