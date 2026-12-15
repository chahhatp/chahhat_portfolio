import { cn } from "@/lib/utils";

/** A little clay pot with two leaves (decorative). */
export function PotIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-9 shrink-0 rounded-xl bg-bark/10 p-1", className)}
    >
      <path d="M16 18 C 16 12, 11 8, 6 9 C 7 14, 11 17, 16 18 Z" className="fill-fern" />
      <path d="M16 18 C 16 11, 21 6, 26 7 C 25 13, 21 17, 16 18 Z" className="fill-leaf" />
      <path d="M8 18 H24 L22 28 H10 Z" className="fill-clay" />
      <rect x="7" y="17" width="18" height="3" rx="1" className="fill-soil" />
    </svg>
  );
}
