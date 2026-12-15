import type { ReactNode } from "react";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { useDocumentMeta } from "@/lib/useDocumentMeta";
import { CustomCursor } from "@/site/cursor/CustomCursor";
import { EVENING_SKY, SkyCanvas } from "@/site/sky/SkyCanvas";
import { CaseStudyFooterNav } from "./CaseStudyFooterNav";
import { CaseStudyHeader, type CaseStudyFacts } from "./CaseStudyHeader";
import { CaseStudyTopBar } from "./CaseStudyTopBar";
import { CARD_CLASS } from "./caseStudyStyles";

interface CaseStudyLayoutProps {
  project: CaseStudyFacts & { readonly slug: string };
  /** The case study's sections, in order. */
  children: ReactNode;
  /** Shown under the sections, e.g. the confidentiality note on office pages. */
  note?: string;
}

/**
 * Shared frame for a case study (spec §2b): a calm, still evening sky, the
 * bird cursor, sticky top bar, header, a readable 720 px column and the
 * previous/next footer. Sets the page title and description.
 */
export function CaseStudyLayout({ project, children, note }: CaseStudyLayoutProps) {
  useDocumentMeta(
    `${project.title}${content.caseStudy.titleSuffix}`,
    `${project.title}: ${project.result}`,
  );

  return (
    <div className="theme-pixel min-h-svh bg-transparent">
      <SkyCanvas fixedProgress={EVENING_SKY} />
      <CaseStudyTopBar title={project.title} />
      <main className="mx-auto flex max-w-[720px] flex-col gap-8 px-4 py-10 text-[17px] leading-[1.7] md:py-14">
        <CaseStudyHeader project={project} />
        {children}
        {note && <p className={cn(CARD_CLASS, "text-sm italic")}>{note}</p>}
        <CaseStudyFooterNav slug={project.slug} />
      </main>
      <CustomCursor phase="evening" />
    </div>
  );
}

/** One titled block of a case study ("The problem", "What I did", …). */
export function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={CARD_CLASS}>
      <h2 className="font-heading text-2xl font-bold">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
