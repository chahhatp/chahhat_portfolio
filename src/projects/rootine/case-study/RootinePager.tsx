import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { neighbours } from "@/site/caseStudy/caseStudyNav";
import { SECTION_IDS } from "@/site/sections";

const copy = content.caseStudy;

/** ← E-commerce brand · Back to all work · Integrations Platform UI →, in glass. */
export function RootinePager({ slug }: { slug: string }) {
  const { previous, next } = neighbours(content.projects, slug);
  return (
    <nav
      aria-label={copy.pagerLabel}
      className="flex flex-col items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between"
    >
      {previous ? (
        <Button asChild variant="glass" className="rounded-full">
          <Link to={previous.route}>
            <ArrowLeft aria-hidden="true" />
            {previous.title}
          </Link>
        </Button>
      ) : (
        <span />
      )}
      <Link
        to={{ pathname: "/", hash: SECTION_IDS.work }}
        className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        {copy.backToAll}
      </Link>
      {next ? (
        <Button asChild variant="secondary" className="min-h-11 rounded-full">
          <Link to={next.route}>
            {next.title}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <span />
      )}
    </nav>
  );
}
