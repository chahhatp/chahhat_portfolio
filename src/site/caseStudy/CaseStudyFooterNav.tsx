import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { SECTION_IDS } from "@/site/sections";
import { neighbours } from "./caseStudyNav";
import { pagerProjects } from "./listedProjects";

const copy = content.caseStudy;

/** "← Previous project / Next project →" plus "Back to all work" (spec §2b). */
export function CaseStudyFooterNav({ slug }: { slug: string }) {
  const { previous, next } = neighbours(pagerProjects(slug), slug);
  return (
    <nav aria-label={copy.pagerLabel} className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        {previous && (
          <Button asChild variant="pixel" className="h-auto py-2 whitespace-normal">
            <Link to={previous.route} aria-label={`${copy.previous}: ${previous.title}`}>
              {copy.previous}
            </Link>
          </Button>
        )}
        {next && (
          <Button asChild variant="pixel" className="h-auto py-2 whitespace-normal sm:ml-auto">
            <Link to={next.route} aria-label={`${copy.next}: ${next.title}`}>
              {copy.next}
            </Link>
          </Button>
        )}
      </div>
      <Button asChild variant="ghost" className="min-h-11 self-center bg-card font-heading">
        <Link to={{ pathname: "/", hash: SECTION_IDS.work }}>{copy.backToAll}</Link>
      </Button>
    </nav>
  );
}
