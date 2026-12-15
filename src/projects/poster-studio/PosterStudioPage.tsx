import "@fontsource/bricolage-grotesque/latin-400.css";
import "@fontsource/bricolage-grotesque/latin-700.css";
import "@fontsource/bricolage-grotesque/latin-800.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";

import { Toaster } from "@/components/ui/sonner";
import { content } from "@/content";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { CaseStudyTopBar } from "@/site/caseStudy/CaseStudyTopBar";
import { ProjectPager } from "@/site/caseStudy/ProjectPager";
import { CodeSection } from "./case-study/CodeSection";
import { DecisionsSection } from "./case-study/DecisionsSection";
import { DesignSystemSection } from "./case-study/DesignSystemSection";
import { FlowSection } from "./case-study/FlowSection";
import { LearnedSection } from "./case-study/LearnedSection";
import { PersonasSection } from "./case-study/PersonasSection";
import { ProblemSection } from "./case-study/ProblemSection";
import { StudioHero } from "./case-study/StudioHero";
import { STUDIO_PAGER, STUDIO_RESUME } from "./case-study/styles";
import { PosterStudio } from "./PosterStudio";

const SLUG = "poster-studio";

/** /projects/poster-studio: the working tool first, then the case study around it. */
export default function PosterStudioPage() {
  const project = content.projects.find((p) => p.slug === SLUG);
  if (!project) throw new Error(`No project in content.ts with slug "${SLUG}"`);
  useDocumentMeta(
    `${project.title}${content.caseStudy.titleSuffix}`,
    `${project.title}: ${project.result}`,
  );

  return (
    <div className="theme-studio min-h-svh">
      <CaseStudyTopBar
        tone="ink"
        title={content.posterStudio.topBar}
        resumeClassName={STUDIO_RESUME}
      />
      <main className="mx-auto flex max-w-[1180px] flex-col gap-20 px-4 py-12 sm:px-6 md:gap-28 md:py-16 lg:px-10">
        <StudioHero project={project} />
        <PosterStudio />
        <ProblemSection />
        <PersonasSection />
        <DecisionsSection />
        <FlowSection />
        <DesignSystemSection />
        <CodeSection />
        <LearnedSection />
        <ProjectPager slug={SLUG} style={STUDIO_PAGER} />
      </main>
      {/* Toasts only exist on the two prototype pages, so sonner ships in their lazy chunks. */}
      <Toaster />
    </div>
  );
}
