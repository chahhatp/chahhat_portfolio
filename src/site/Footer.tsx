import { content } from "@/content";
import { HowIBuiltThis } from "./HowIBuiltThis";

/** Footer on the garden floor: "© 2026 Chahhat Pandit · made of pixels · How I built this". */
export function Footer() {
  return (
    <footer className="theme-pixel relative z-30 bg-foreground px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 text-center text-xs">
        <p>{content.home.footer}</p>
        <span aria-hidden="true">·</span>
        <HowIBuiltThis />
      </div>
    </footer>
  );
}
