import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { ResumeButton } from "@/site/nav/ResumeButton";
import { SECTION_IDS } from "@/site/sections";

/** "card": the office case studies' white bar. "ink": the dark pixel bar the personal projects use. */
type TopBarTone = "card" | "ink";

const TONES: Record<TopBarTone, { header: string; row: string; allWork: string; title: string }> = {
  card: {
    header: "border-b-4 border-foreground bg-card",
    row: "py-2",
    allWork: "font-heading",
    title: "font-heading text-lg",
  },
  ink: {
    header: "bg-foreground text-background",
    row: "py-1.5",
    allWork: "font-pixel hover:bg-background/10 hover:text-background",
    title: "font-pixel",
  },
};

interface CaseStudyTopBarProps {
  /** Shown in the middle from `sm` up. */
  title: string;
  tone?: TopBarTone;
  /** Extra classes on the header, e.g. a theme wrapper class. */
  className?: string;
  resumeClassName?: string;
}

/** Sticky top bar: "← All work", the project title and the Résumé button (spec §2b). */
export function CaseStudyTopBar({
  title,
  tone = "card",
  className,
  resumeClassName,
}: CaseStudyTopBarProps) {
  const styles = TONES[tone];
  return (
    <header
      className={cn("sticky top-0 z-40 pt-[env(safe-area-inset-top)]", styles.header, className)}
    >
      <div className={cn("mx-auto flex max-w-6xl items-center gap-2 px-3 md:px-8", styles.row)}>
        <Button
          asChild
          variant="ghost"
          className={cn("min-h-11 shrink-0 px-2 text-base", styles.allWork)}
        >
          <Link to={{ pathname: "/", hash: SECTION_IDS.work }}>{content.caseStudy.allWork}</Link>
        </Button>
        <p className={cn("hidden min-w-0 flex-1 truncate text-center sm:block", styles.title)}>
          {title}
        </p>
        <ResumeButton className={cn("ml-auto shrink-0 sm:ml-0", resumeClassName)} />
      </div>
    </header>
  );
}
