import { content } from "@/content";
import { GOLDEN_ANGLE, HUES, PALETTE } from "../tokens";

const C = 120;
const R = 100;

/** Screen position of a hue on the wheel (0° to the right, clockwise). */
function at(hue: number, radius = R) {
  const t = (hue * Math.PI) / 180;
  return { x: C + radius * Math.cos(t), y: C + radius * Math.sin(t) };
}

const DOTS = [
  { hue: HUES.heartPink, fill: PALETTE.heartPink },
  { hue: HUES.tangerine, fill: PALETTE.tangerine },
  { hue: HUES.forest, fill: PALETTE.forest },
];
/** The in-between golden-angle steps from pink, drawn as hollow marks. */
const STEPS = [1, 2].map((n) => (HUES.heartPink + n * GOLDEN_ANGLE) % 360);

/** Wheel with heart pink, tangerine and forest joined to the centre. */
export function ColourWheel() {
  return (
    <figure className="text-center">
      <svg
        viewBox="0 0 240 240"
        className="mx-auto w-full max-w-[280px]"
        role="img"
        aria-label={content.shirty.colour.wheel}
      >
        <circle
          cx={C}
          cy={C}
          r={R}
          fill="none"
          stroke={PALETTE.pinkInk}
          strokeWidth={1.5}
          strokeDasharray="2 4"
        />
        {STEPS.map((hue) => {
          const p = at(hue);
          return (
            <circle
              key={hue}
              cx={p.x}
              cy={p.y}
              r={6}
              fill={PALETTE.white}
              stroke="#B8A9A4"
              strokeWidth={2}
            />
          );
        })}
        {DOTS.map(({ hue, fill }) => {
          const p = at(hue);
          return (
            <g key={hue}>
              <line x1={C} y1={C} x2={p.x} y2={p.y} stroke={fill} strokeWidth={3} />
              <circle
                cx={p.x}
                cy={p.y}
                r={17}
                fill={fill}
                stroke={PALETTE.forest}
                strokeWidth={3}
              />
            </g>
          );
        })}
        <circle cx={C} cy={C} r={5} fill={PALETTE.forest} />
      </svg>
      <figcaption className="mt-[21px] text-sm leading-relaxed text-muted-foreground">
        {content.shirty.colour.wheelNote}
      </figcaption>
    </figure>
  );
}
