import { cn } from "@/lib/utils";
import { SHIRT_COLOURS, type ShirtColour } from "./tokens";

/** Round colour dot for a shirt colour; the pink stripe shows as stripes. */
export function ColourSwatch({ colour, className }: { colour: ShirtColour; className?: string }) {
  const { fill, line, stripe } = SHIRT_COLOURS[colour];
  const background = stripe
    ? `repeating-linear-gradient(90deg, ${stripe} 0 4px, ${fill} 4px 8px)`
    : fill;
  return (
    <span
      aria-hidden="true"
      className={cn("inline-block size-6 shrink-0 rounded-full border-2", className)}
      style={{ background, borderColor: line }}
    />
  );
}
