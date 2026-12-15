import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { ResumeButton } from "@/site/nav/ResumeButton";
import { SECTION_IDS } from "@/site/sections";

/** Sticky top bar: "← All work", the project title and the Résumé button (spec §2b). */
export function CaseStudyTopBar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-foreground bg-card pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-2 md:px-8">
        <Button asChild variant="ghost" className="min-h-11 shrink-0 px-2 font-heading text-base">
          <Link to={{ pathname: "/", hash: SECTION_IDS.work }}>{content.caseStudy.allWork}</Link>
        </Button>
        <p className="hidden min-w-0 flex-1 truncate text-center font-heading text-lg sm:block">
          {title}
        </p>
        <ResumeButton className="ml-auto shrink-0 sm:ml-0" />
      </div>
    </header>
  );
}
