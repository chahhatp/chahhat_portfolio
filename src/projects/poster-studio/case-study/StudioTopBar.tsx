import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { ResumeButton } from "@/site/nav/ResumeButton";
import { SECTION_IDS } from "@/site/sections";

/** Ink top bar in the site's pixel voice: "← All work", who and what, Résumé. */
export function StudioTopBar() {
  return (
    <header className="sticky top-0 z-40 bg-foreground pt-[env(safe-area-inset-top)] text-background">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-3 py-1.5 md:px-8">
        <Button
          asChild
          variant="ghost"
          className="min-h-11 shrink-0 px-2 font-pixel text-base hover:bg-background/10 hover:text-background"
        >
          <Link to={{ pathname: "/", hash: SECTION_IDS.work }}>{content.caseStudy.allWork}</Link>
        </Button>
        <p className="hidden min-w-0 flex-1 truncate text-center font-pixel sm:block">
          {content.posterStudio.topBar}
        </p>
        <ResumeButton className="ml-auto shrink-0 border-2 bg-highlight font-pixel text-foreground shadow-none hover:bg-highlight/90 sm:ml-0" />
      </div>
    </header>
  );
}
