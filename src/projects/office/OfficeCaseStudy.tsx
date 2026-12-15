import { content } from "@/content";
import { CaseSection, CaseStudyLayout } from "@/site/caseStudy/CaseStudyLayout";
import { OfficeVisual } from "./diagrams/OfficeVisual";
import { workProject } from "./workProjects";

const sections = content.caseStudy.sections;

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** An office (MasterControl) case study: text from content.ts plus recreated visuals. */
export default function OfficeCaseStudy({ slug }: { slug: string }) {
  const project = workProject(slug);
  return (
    <CaseStudyLayout project={project} note={content.caseStudy.confidential}>
      <CaseSection title={sections.problem}>
        <p>{project.problem}</p>
      </CaseSection>
      <CaseSection title={sections.whatIDid}>
        <Bullets items={project.whatIDid} />
        {project.visuals.map((visual) => (
          <OfficeVisual key={visual.caption} visual={visual} />
        ))}
      </CaseSection>
      <CaseSection title={sections.result}>
        <p>{project.outcome}</p>
      </CaseSection>
      <CaseSection title={sections.learned}>
        <Bullets items={project.learned} />
      </CaseSection>
    </CaseStudyLayout>
  );
}
