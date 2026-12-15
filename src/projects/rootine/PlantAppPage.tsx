import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";

import { Toaster } from "@/components/ui/sonner";
import { content } from "@/content";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { CaseStudyTopBar } from "@/site/caseStudy/CaseStudyTopBar";
import { ProjectPager } from "@/site/caseStudy/ProjectPager";
import { CodeSection } from "./case-study/CodeSection";
import { DecisionsSection } from "./case-study/DecisionsSection";
import { FlowSection } from "./case-study/FlowSection";
import { LeafBackground } from "./case-study/LeafBackground";
import { LearnedSection } from "./case-study/LearnedSection";
import { PersonasSection } from "./case-study/PersonasSection";
import { ProblemSection } from "./case-study/ProblemSection";
import { RootineHero } from "./case-study/RootineHero";
import { ROOTINE_PAGER } from "./case-study/styles";
import { StatesSection } from "./case-study/StatesSection";
import { VisualSystemSection } from "./case-study/VisualSystemSection";

const SLUG = "plant-app";

/** /projects/plant-app: the working Rootine prototype, then the case study around it. */
export default function PlantAppPage() {
  const project = content.projects.find((p) => p.slug === SLUG);
  const appName = project?.appName;
  if (!project || !appName) throw new Error(`No Rootine project in content.ts with slug "${SLUG}"`);
  useDocumentMeta(`${appName}${content.caseStudy.titleSuffix}`, `${appName}: ${project.result}`);

  return (
    <div className="theme-rootine relative min-h-svh overflow-x-clip">
      <CaseStudyTopBar
        tone="ink"
        title={content.rootine.topBar}
        className="theme-pixel"
        resumeClassName="border-2 shadow-none"
      />
      <LeafBackground />
      <main className="relative mx-auto flex max-w-[1180px] flex-col gap-20 px-4 py-10 sm:px-6 md:gap-28 md:py-16 lg:px-10">
        <RootineHero project={{ ...project, appName }} />
        <ProblemSection />
        <FlowSection />
        <PersonasSection />
        <DecisionsSection />
        <StatesSection />
        <VisualSystemSection />
        <CodeSection />
        <LearnedSection />
        <ProjectPager slug={SLUG} style={ROOTINE_PAGER} />
      </main>
      {/* Toasts only exist on the two prototype pages, so sonner ships in their lazy chunks. */}
      <Toaster />
    </div>
  );
}
