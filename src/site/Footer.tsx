import { HowIBuiltThis } from "./HowIBuiltThis";

/** Footer on the garden floor. For now it only holds the "How I built this" link. */
export function Footer() {
  return (
    <footer className="theme-pixel relative z-30 bg-foreground px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-background">
      <div className="mx-auto flex max-w-6xl justify-center">
        <HowIBuiltThis />
      </div>
    </footer>
  );
}
