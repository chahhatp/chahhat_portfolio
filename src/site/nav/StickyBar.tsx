import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { HERO_ID } from "@/site/sections";
import { HomeBadge, SectionLink } from "./navLinks";
import { NAV_SECTIONS, emailHref } from "./navTargets";
import { ResumeButton } from "./ResumeButton";
import { useScrolledPast } from "./useScrolledPast";

/**
 * Small pill bar pinned once the hero has scrolled away (spec §2, §2c).
 * Desktop: badge, all links and Résumé. Phones: Work · Résumé · Email.
 */
export function StickyBar() {
  const visible = useScrolledPast(HERO_ID);
  if (!visible) return null;

  return (
    // The full-width strip lets clicks through; only the pill itself catches them.
    <div className="theme-pixel pointer-events-none fixed inset-x-0 top-[calc(0.75rem+env(safe-area-inset-top))] z-40 flex justify-center bg-transparent px-3">
      <nav
        aria-label={content.nav.stickyLabel}
        className="pointer-events-auto flex items-center gap-2 rounded-full border-4 border-foreground bg-card px-3 py-1 shadow-[4px_4px_0_var(--foreground)]"
      >
        <HomeBadge className="hidden md:inline-flex" />
        <ul className="flex items-center gap-1">
          {NAV_SECTIONS.map((section) => (
            <li key={section} className={section === "work" ? undefined : "hidden md:block"}>
              <SectionLink section={section} />
            </li>
          ))}
        </ul>
        <ResumeButton />
        <Button asChild variant="ghost" className="min-h-11 font-heading text-base md:hidden">
          <a href={emailHref()}>{content.nav.email}</a>
        </Button>
      </nav>
    </div>
  );
}
