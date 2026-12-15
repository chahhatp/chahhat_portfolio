import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { emailHref, sectionHref } from "@/site/nav/navTargets";
import { ResumeButton } from "@/site/nav/ResumeButton";
import { useRecruiterMode } from "./recruiterContext";

const LINK_CLASS = "min-h-11 px-2 font-heading text-base md:px-4";

/**
 * Slim bar pinned to the top in recruiter mode: Work · Experience · Résumé ↓ ·
 * Email (spec §2a). Sticky rather than fixed, so it takes up room above the
 * hero instead of covering it; on phones the exit button wraps to a 2nd row.
 */
export function RecruiterBar() {
  const { active, exit } = useRecruiterMode();
  if (!active) return null;

  return (
    <div className="theme-pixel sticky top-0 z-50 border-b-4 border-foreground pt-[env(safe-area-inset-top)]">
      <nav
        aria-label={content.recruiter.barLabel}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-1 gap-y-2 px-3 py-2 md:flex-nowrap md:justify-start md:gap-2 md:px-8"
      >
        <Button asChild variant="ghost" className={LINK_CLASS}>
          <a href={sectionHref("work")}>{content.recruiter.links.work}</a>
        </Button>
        <Button asChild variant="ghost" className={LINK_CLASS}>
          <a href={sectionHref("experience")}>{content.recruiter.links.experience}</a>
        </Button>
        <ResumeButton />
        <Button asChild variant="ghost" className={LINK_CLASS}>
          <a href={emailHref()}>{content.nav.email}</a>
        </Button>
        <Button variant="outline" className="min-h-11 md:ml-auto" onClick={exit}>
          {content.recruiter.exit}
        </Button>
      </nav>
    </div>
  );
}
