import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { neighbours } from "@/site/caseStudy/caseStudyNav";
import { SECTION_IDS } from "@/site/sections";

const copy = content.caseStudy;

type Project = (typeof content.projects)[number];

/** Personal projects go by their product name ("Keep It Shirty"), as on the board. */
function shortName(project: Project): string {
  return ("brand" in project && project.brand) || project.title;
}

/** Previous / Back to all work / Next, in studio style (spec §2b). */
export function StudioPager({ slug }: { slug: string }) {
  const { previous, next } = neighbours(content.projects, slug);
  return (
    <nav
      aria-label={copy.pagerLabel}
      className="flex flex-col items-center gap-4 border-t border-foreground pt-8 sm:flex-row sm:justify-between"
    >
      {previous ? (
        <Button asChild variant="outline" className="min-h-11 bg-card">
          <Link to={previous.route}>
            <ArrowLeft aria-hidden="true" />
            {shortName(previous)}
          </Link>
        </Button>
      ) : (
        <span />
      )}
      <Link
        to={{ pathname: "/", hash: SECTION_IDS.work }}
        className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
      >
        {copy.backToAll}
      </Link>
      {next ? (
        <Button asChild className="min-h-11">
          <Link to={next.route}>
            {shortName(next)}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <span />
      )}
    </nav>
  );
}
