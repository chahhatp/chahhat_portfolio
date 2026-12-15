import type { ComponentProps } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { sectionHref, type NavSection } from "./navTargets";

interface SectionLinkProps extends ComponentProps<"a"> {
  section: NavSection;
}

/**
 * A nav link to a home section; Contact is the pink accent button (spec §2).
 * Extra props go to the <a>, so it works inside `SheetClose asChild`.
 */
export function SectionLink({ section, className, ...rest }: SectionLinkProps) {
  return (
    <Button
      asChild
      variant={section === "contact" ? "pixel" : "ghost"}
      className={cn("min-h-11 font-heading text-base", className)}
    >
      <a href={sectionHref(section)} {...rest}>
        {content.nav.links[section]}
      </a>
    </Button>
  );
}

/** The CP logo badge, linking home. */
export function HomeBadge({ className }: { className?: string }) {
  return (
    <Button
      asChild
      variant="pixel"
      className={cn("min-w-11 bg-card font-pixel text-lg text-card-foreground", className)}
    >
      <Link to="/" aria-label={content.nav.home}>
        {content.initials}
      </Link>
    </Button>
  );
}
