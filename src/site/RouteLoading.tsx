import { content } from "@/content";

/**
 * Shown while a lazy case-study chunk loads on a first visit (deep link or
 * refresh). Pixel dots that blink in turn; still under reduced motion.
 */
export function RouteLoading() {
  return (
    <div
      role="status"
      className="theme-pixel grid min-h-svh place-items-center bg-background font-heading text-foreground"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-3 animate-pulse bg-foreground motion-reduce:animate-none"
              style={{ animationDelay: `${i * 200}ms` }}
            />
          ))}
        </div>
        <p className="text-lg">{content.routeLoading}</p>
      </div>
    </div>
  );
}
