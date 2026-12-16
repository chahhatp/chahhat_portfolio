import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { neighbours } from "@/site/caseStudy/caseStudyNav";
import { pagerProjects } from "@/site/caseStudy/listedProjects";
import { SECTION_IDS } from "@/site/sections";

const copy = content.caseStudy;

type Project = (typeof content.projects)[number];
type PagerButton = Pick<ComponentProps<typeof Button>, "variant" | "className">;

export interface ProjectPagerStyle {
  /** Classes for the top rule, e.g. its border colour. */
  readonly rule: string;
  readonly previous: PagerButton;
  readonly backLink: string;
  readonly next: PagerButton;
  /** The name shown on the previous / next buttons. */
  readonly nameOf: (project: Project) => string;
}

/** Previous / Back to all work / Next for a personal project, styled by its theme (spec §2b). */
export function ProjectPager({ slug, style }: { slug: string; style: ProjectPagerStyle }) {
  const { previous, next } = neighbours(pagerProjects(slug), slug);
  return (
    <nav
      aria-label={copy.pagerLabel}
      className={cn(
        "flex flex-col items-center gap-4 border-t pt-8 sm:flex-row sm:justify-between",
        style.rule,
      )}
    >
      {previous ? (
        <Button asChild {...style.previous}>
          <Link to={previous.route}>
            <ArrowLeft aria-hidden="true" />
            {style.nameOf(previous)}
          </Link>
        </Button>
      ) : (
        <span />
      )}
      <Link
        to={{ pathname: "/", hash: SECTION_IDS.work }}
        className={cn(
          "inline-flex min-h-11 items-center text-sm underline underline-offset-4",
          style.backLink,
        )}
      >
        {copy.backToAll}
      </Link>
      {next ? (
        <Button asChild {...style.next}>
          <Link to={next.route}>
            {style.nameOf(next)}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <span />
      )}
    </nav>
  );
}
