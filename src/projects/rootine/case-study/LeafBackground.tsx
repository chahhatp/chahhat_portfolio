import { cn } from "@/lib/utils";
import { pageLeafOpacity } from "../tokens";

type LeafColour = "fill-moss" | "fill-fern" | "fill-soil" | "fill-clay";

interface Leaf {
  /** Distance down the page, in %. */
  top: number;
  side: "left" | "right";
  /** Width in vw (capped in px), so leaves scale with the screen. */
  size: number;
  rotate: number;
  colour: LeafColour;
}

// Placed to echo the board: big flat leaves drifting in from both edges.
const LEAVES: readonly Leaf[] = [
  { top: -2, side: "left", size: 46, rotate: -18, colour: "fill-moss" },
  { top: 0, side: "right", size: 30, rotate: 200, colour: "fill-fern" },
  { top: 6, side: "right", size: 36, rotate: 160, colour: "fill-soil" },
  { top: 15, side: "left", size: 44, rotate: -8, colour: "fill-clay" },
  { top: 24, side: "right", size: 50, rotate: 190, colour: "fill-moss" },
  { top: 35, side: "left", size: 40, rotate: 12, colour: "fill-fern" },
  { top: 44, side: "right", size: 42, rotate: 170, colour: "fill-clay" },
  { top: 56, side: "left", size: 46, rotate: -14, colour: "fill-moss" },
  { top: 68, side: "right", size: 38, rotate: 196, colour: "fill-soil" },
  { top: 82, side: "right", size: 44, rotate: 165, colour: "fill-clay" },
  { top: 90, side: "left", size: 36, rotate: -6, colour: "fill-fern" },
];

/** Flat leaf shapes behind the frosted panels (decorative, never catches a click). */
export function LeafBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity: pageLeafOpacity }}
    >
      {LEAVES.map((leaf) => (
        <svg
          key={`${leaf.top}-${leaf.side}`}
          viewBox="0 0 200 100"
          className={cn(
            "absolute max-w-[720px]",
            leaf.side === "left" ? "-left-[12vw]" : "-right-[12vw]",
          )}
          style={{ top: `${leaf.top}%`, width: `${leaf.size}vw`, rotate: `${leaf.rotate}deg` }}
        >
          <path
            d="M0 50 C 50 -5, 150 -5, 200 50 C 150 105, 50 105, 0 50 Z"
            className={leaf.colour}
          />
        </svg>
      ))}
    </div>
  );
}
