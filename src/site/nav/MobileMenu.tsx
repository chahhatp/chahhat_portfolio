import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionLink } from "./navLinks";
import { NAV_SECTIONS } from "./navTargets";

/** Phone navigation: a menu button that opens the section links in a Sheet (spec §2c). */
export function MobileMenu({ className }: { className?: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="pixel" size="icon" className={cn("size-11", className)}>
          <Menu aria-hidden="true" />
          <span className="sr-only">{content.nav.menu}</span>
        </Button>
      </SheetTrigger>
      {/* Portalled out of the page wrapper, so it carries its own theme. */}
      <SheetContent side="right" showCloseButton={false} className="theme-pixel p-5">
        <SheetHeader className="flex-row items-center justify-between p-0">
          <SheetTitle className="font-heading text-xl">{content.nav.menuTitle}</SheetTitle>
          <SheetClose asChild>
            <Button variant="pixel" size="icon" className="size-11">
              <X aria-hidden="true" />
              <span className="sr-only">{content.nav.closeMenu}</span>
            </Button>
          </SheetClose>
        </SheetHeader>
        <ul className="flex flex-col gap-3">
          {NAV_SECTIONS.map((section) => (
            <li key={section}>
              <SheetClose asChild>
                <SectionLink section={section} className="w-full justify-start" />
              </SheetClose>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
