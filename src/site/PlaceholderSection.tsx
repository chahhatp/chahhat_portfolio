import { content } from "@/content";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { SECTION_IDS, type SectionId } from "@/site/sections";

/**
 * A home section that so far only has its heading. Gives the nav, the
 * recruiter bar and "Skip to work" a real target; its content comes later.
 * Focusable (tabIndex -1) so "Skip to work" can move keyboard focus here.
 */
export function PlaceholderSection({ section }: { section: SectionId }) {
  const headingId = `${SECTION_IDS[section]}-heading`;
  return (
    <section
      id={SECTION_IDS[section]}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="theme-pixel relative min-h-[60vh] scroll-mt-24 bg-transparent px-5 py-16 outline-none"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id={headingId}
          className="inline-block border-4 border-foreground bg-card px-4 py-2 font-heading text-3xl shadow-[4px_4px_0_var(--foreground)]"
          {...AVOID_MARKER}
        >
          {content.sections[section]}
        </h2>
      </div>
    </section>
  );
}
