import type { ReactNode } from "react";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SECTION_IDS, type SectionId } from "@/site/sections";
import { headingId } from "./homeStyles";

const HEADING_SHADOWS = {
  skills: "text-shadow-skills",
  ink: "text-shadow-ink",
} as const;

interface HomeSectionProps {
  section: SectionId;
  children: ReactNode;
  /** Draw the white heading over the sky. Without it, the children render the h2 with `headingId(section)`. */
  heading?: keyof typeof HEADING_SHADOWS;
  className?: string;
}

/**
 * A home section with its anchor id. Focusable (tabIndex -1) so the nav and
 * "Skip to work" can move keyboard focus to it.
 */
export function HomeSection({ section, children, heading, className }: HomeSectionProps) {
  const id = SECTION_IDS[section];
  return (
    <section
      id={id}
      aria-labelledby={headingId(section)}
      tabIndex={-1}
      className={cn(
        "theme-pixel relative z-10 scroll-mt-24 bg-transparent px-4 py-10 outline-none sm:px-5 md:py-14",
        className,
      )}
    >
      <div className="mx-auto max-w-[1120px]">
        {heading && (
          <h2
            id={headingId(section)}
            className={cn(
              "mb-6 font-pixel text-4xl font-bold text-white md:mb-8 md:text-5xl",
              HEADING_SHADOWS[heading],
            )}
          >
            {content.sections[section]}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
