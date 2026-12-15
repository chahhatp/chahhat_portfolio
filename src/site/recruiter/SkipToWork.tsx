import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { sectionHref } from "@/site/nav/navTargets";
import { useRecruiterMode } from "./recruiterContext";

/**
 * "Skip to work": turns on recruiter mode and jumps to Selected work. A real
 * link, so it still jumps to #work if JavaScript hasn't run.
 */
function SkipToWorkLink({ className }: { className?: string }) {
  const { skipToWork } = useRecruiterMode();
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    skipToWork();
  };
  return (
    <Button asChild variant="pixel" className={cn("font-heading", className)}>
      <a href={sectionHref("work")} onClick={onClick}>
        {content.recruiter.skipToWork}
      </a>
    </Button>
  );
}

/** First Tab stop on the page; hidden until focused. */
export function SkipLink() {
  return (
    <SkipToWorkLink className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70]" />
  );
}

/** The smaller pixel button in the hero, under the main buttons. */
export function SkipToWorkButton({ className }: { className?: string }) {
  return <SkipToWorkLink className={cn("text-sm", className)} />;
}
