import { content } from "@/content";
import { cn } from "@/lib/utils";
import { BIG_LOBE, BUTTON, HEART_VIEWBOX, HOLES, STROKE, THREAD } from "./heartPaths";
import { PALETTE } from "./tokens";

interface HeartMarkProps {
  /** Thread colour; defaults to the text colour. */
  className?: string;
  /** Colour of the four button holes (the ground the mark sits on). */
  holeColour?: string;
  /** Accessible name; leave out for a decorative mark. */
  label?: string;
  /** Draw the golden-ratio circles and labels behind the mark. */
  construction?: boolean;
}

function Construction() {
  const labels = content.shirty.mark.labels;
  return (
    <g fill="none" stroke="currentColor" strokeWidth={1.4}>
      <g className="text-tint-2" strokeWidth={0.8}>
        <line x1={40} y1={200} x2={400} y2={200} />
        <line x1={160} y1={70} x2={160} y2={340} />
        <line x1={292} y1={70} x2={292} y2={340} />
      </g>
      <g className="text-forest" strokeDasharray="4 4">
        <circle cx={160} cy={200} r={80} />
        <circle cx={292} cy={150} r={49.4} />
        <circle cx={BUTTON.cx} cy={BUTTON.cy} r={30.6} />
      </g>
      <g className="fill-forest text-[13px] font-semibold" stroke="none">
        <text x={163} y={194}>
          {labels.big}
        </text>
        <text x={300} y={140}>
          {labels.small}
        </text>
        <text x={58} y={318}>
          {labels.button}
        </text>
      </g>
    </g>
  );
}

/** The Keep It Shirty heart: one thread that loops into a heart and ends in a button. */
export function HeartMark({
  className,
  holeColour = PALETTE.cream,
  label,
  construction,
}: HeartMarkProps) {
  return (
    <svg
      viewBox={HEART_VIEWBOX}
      className={cn("text-heart", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {construction && <Construction />}
      <g fill="none" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round">
        <path d={BIG_LOBE} />
        <path d={THREAD} />
      </g>
      <circle {...BUTTON} fill="currentColor" />
      {HOLES.map(([dx, dy]) => (
        <circle
          key={`${dx}${dy}`}
          cx={BUTTON.cx + dx}
          cy={BUTTON.cy + dy}
          r={2.6}
          fill={holeColour}
        />
      ))}
    </svg>
  );
}
