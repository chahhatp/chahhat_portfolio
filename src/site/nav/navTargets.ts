import { content } from "@/content";
import { SECTION_IDS } from "@/site/sections";

export type NavSection = keyof typeof content.nav.links;
export const NAV_SECTIONS: readonly NavSection[] = ["about", "skills", "work", "contact"];

export const sectionHref = (id: keyof typeof SECTION_IDS) => `#${SECTION_IDS[id]}`;
export const emailHref = () => `mailto:${content.contact.email}`;
