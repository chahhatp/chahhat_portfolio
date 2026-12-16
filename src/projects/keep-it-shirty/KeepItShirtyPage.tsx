import "@fontsource/fraunces/latin-700.css";
import "@fontsource/fraunces/latin-900.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";

import { content } from "@/content";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { CaseStudyTopBar } from "@/site/caseStudy/CaseStudyTopBar";
import { ProjectPager } from "@/site/caseStudy/ProjectPager";
import { BriefSection } from "./case-study/BriefSection";
import { CodeSection } from "./case-study/CodeSection";
import { ColourSection } from "./case-study/ColourSection";
import { ComponentsSection } from "./case-study/ComponentsSection";
import { LearnedSection } from "./case-study/LearnedSection";
import { MarkSection } from "./case-study/MarkSection";
import { MomentsSection } from "./case-study/MomentsSection";
import { PackagingSection } from "./case-study/PackagingSection";
import { ProcessSection } from "./case-study/ProcessSection";
import { RangeSection } from "./case-study/RangeSection";
import { ShirtyHero } from "./case-study/ShirtyHero";
import { SignaturesSection } from "./case-study/SignaturesSection";
import { StoreSection } from "./case-study/StoreSection";
import { SHIRTY_PAGER } from "./case-study/styles";
import { TypeSection } from "./case-study/TypeSection";
import { SHIRTY_SLUG, shirtyProject } from "./project";

/** /projects/ecommerce-brand: the Keep It Shirty identity, built on φ, and its working storefront. */
export default function KeepItShirtyPage() {
  const { brand, result, timeline } = shirtyProject;
  useDocumentMeta(`${brand}${content.caseStudy.titleSuffix}`, `${brand}: ${result}`);

  return (
    <div className="theme-shirty min-h-svh overflow-x-clip">
      <CaseStudyTopBar
        tone="ink"
        title={content.shirty.topBar}
        className="theme-pixel"
        resumeClassName="border-2 border-contact-ink bg-contact-ink font-pixel text-foreground shadow-none hover:bg-contact-ink/90"
      />
      <main className="mx-auto flex max-w-[1180px] flex-col gap-[55px] px-4 py-[34px] sm:px-6 md:gap-[89px] md:py-[55px] lg:px-10">
        <ShirtyHero brand={brand} timeline={timeline} />
        <div aria-hidden="true" className="stitch" />
        <BriefSection />
        <MarkSection />
        <ColourSection />
        <TypeSection />
        <MomentsSection />
        <RangeSection />
        <SignaturesSection />
        <StoreSection />
        <ProcessSection />
        <ComponentsSection />
        <PackagingSection />
        <CodeSection />
        <LearnedSection />
        <ProjectPager slug={SHIRTY_SLUG} style={SHIRTY_PAGER} />
      </main>
    </div>
  );
}
