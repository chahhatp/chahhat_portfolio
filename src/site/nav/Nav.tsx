import { content } from "@/content";
import { MobileMenu } from "./MobileMenu";
import { HomeBadge, SectionLink } from "./navLinks";
import { NAV_SECTIONS } from "./navTargets";
import { ResumeButton } from "./ResumeButton";

/** Top nav over the hero (not sticky): links on desktop, a Sheet menu on phones. */
export function Nav() {
  return (
    <header className="theme-pixel relative z-30 bg-transparent">
      <nav
        aria-label={content.nav.mainLabel}
        className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 md:px-8"
      >
        <HomeBadge />
        <ul className="ml-auto hidden items-center gap-2 md:flex">
          {NAV_SECTIONS.map((section) => (
            <li key={section}>
              <SectionLink section={section} />
            </li>
          ))}
        </ul>
        <ResumeButton className="ml-auto md:ml-2" />
        <MobileMenu className="md:hidden" />
      </nav>
    </header>
  );
}
