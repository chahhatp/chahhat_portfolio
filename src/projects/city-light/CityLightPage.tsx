import { Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { CaseSection, CaseStudyLayout } from "@/site/caseStudy/CaseStudyLayout";
import { GithubLink } from "@/site/caseStudy/GithubLink";

const SLUG = "city-light";
const copy = content.cityLight;

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** /projects/city-light: what the game is, how to play, how it's built, and the live link. */
export default function CityLightPage() {
  const project = content.projects.find((p) => p.slug === SLUG);
  const coverAlt = project?.coverAlt;
  if (!project || !coverAlt)
    throw new Error(`No City Light project in content.ts with slug "${SLUG}"`);

  return (
    <CaseStudyLayout project={{ ...project, coverAlt }}>
      <CaseSection title={copy.sections.game}>
        <p className="font-heading text-xl italic">{copy.tagline}</p>
        <p>{copy.premise}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button asChild variant="pixel" className="min-h-11 font-heading text-base">
            <a href={copy.playUrl} target="_blank" rel="noreferrer">
              <Gamepad2 aria-hidden="true" />
              {copy.playLabel}
            </a>
          </Button>
          <GithubLink
            label={copy.codeLabel}
            url={copy.codeUrl}
            variant="pixel"
            buttonClassName="bg-card font-heading text-base hover:bg-card/90"
          />
        </div>
      </CaseSection>
      <CaseSection title={copy.sections.goal}>
        <p>{copy.goal}</p>
        <Bullets items={copy.alongTheWay} />
        <p>{copy.replay}</p>
      </CaseSection>
      <CaseSection title={copy.sections.controls}>
        <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[auto_1fr]">
          {copy.controls.map(({ input, action }) => (
            <div key={input} className="contents">
              <dt className="font-code font-bold">{input}</dt>
              <dd>{action}</dd>
            </div>
          ))}
        </dl>
      </CaseSection>
      <CaseSection title={copy.sections.built}>
        <Bullets items={copy.built} />
      </CaseSection>
    </CaseStudyLayout>
  );
}
