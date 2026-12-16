import { useId } from "react";
import { cn } from "@/lib/utils";
import { BIG_LOBE, HEART_VIEWBOX, STROKE, THREAD } from "./heartPaths";
import { PALETTE, SHIRT_COLOURS, type ShirtColour } from "./tokens";

export interface ShirtLook {
  colour: ShirtColour;
  collarUp?: boolean;
  buttonOpen?: boolean;
  inseam?: boolean;
  tote?: boolean;
}

interface ShirtProps extends ShirtLook {
  /** Accessible description of the shirt as drawn; leave out when the art is decorative. */
  label?: string;
  className?: string;
}

const BODY =
  "M175 68 L130 82 L85 165 L118 182 L135 150 L138 322 L262 322 L265 150 L282 182 L315 165 L270 82 L225 68 Z";
const COLLAR_DOWN = ["175,68 166,46 200,96", "225,68 234,46 200,96"];
const COLLAR_UP = ["175,68 154,24 192,72", "225,68 246,24 208,72"];
const BUTTONS = [124, 154, 184, 214, 244];

/** A small heart drawn from the brand paths, fitted into a box at (x, y); the thread is thickened so it reads small. */
function MiniHeart({ x, y, size, colour }: { x: number; y: number; size: number; colour: string }) {
  return (
    <svg x={x} y={y} width={size} height={size * 0.76} viewBox={HEART_VIEWBOX}>
      <g fill="none" stroke={colour} strokeWidth={STROKE * 1.6} strokeLinecap="round">
        <path d={BIG_LOBE} />
        <path d={THREAD} />
      </g>
    </svg>
  );
}

/** The shirt (spec §10): colour, collar, top button, inseam peek and tote are all props. */
export function Shirt({
  colour,
  collarUp,
  buttonOpen,
  inseam,
  tote,
  label,
  className,
}: ShirtProps) {
  const stripeId = useId();
  const { fill, line, stripe } = SHIRT_COLOURS[colour];
  const detail = colour === "cottonWhite" || colour === "pinkStripe" ? line : PALETTE.white;
  const collar = collarUp ? COLLAR_UP : COLLAR_DOWN;

  return (
    <svg
      viewBox="60 10 340 330"
      className={cn("h-auto w-full", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {stripe && (
        <defs>
          <pattern id={stripeId} width={24} height={10} patternUnits="userSpaceOnUse">
            <rect width={24} height={10} fill={fill} />
            <rect width={8} height={10} fill={stripe} />
          </pattern>
        </defs>
      )}
      <path
        d={BODY}
        fill={stripe ? `url(#${stripeId})` : fill}
        stroke={line}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {/* Sleeve hems and the placket. */}
      <g stroke={detail} strokeWidth={3} strokeLinecap="round">
        <line x1={99} y1={160} x2={112} y2={167} />
        <line x1={301} y1={160} x2={288} y2={167} />
        <line x1={200} y1={buttonOpen ? 128 : 96} x2={200} y2={320} />
      </g>
      {buttonOpen && <polygon points="188,92 200,130 212,92" fill={line} />}
      {collar.map((points) => (
        <polygon
          key={points}
          points={points}
          fill={stripe ? PALETTE.white : fill}
          stroke={line}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      ))}
      {BUTTONS.map((cy, i) => (
        <circle
          key={cy}
          cx={i === 0 && buttonOpen ? 214 : 200}
          cy={i === 0 && buttonOpen ? 118 : cy}
          r={5}
          fill={PALETTE.white}
          stroke={line}
          strokeWidth={2.5}
        />
      ))}
      <rect
        x={222}
        y={160}
        width={26}
        height={26}
        rx={3}
        fill="none"
        stroke={detail}
        strokeWidth={3}
      />
      {inseam && (
        <g>
          {/* The side seam folded back to show the heart stitched inside. */}
          <polygon
            points="262,212 304,236 300,300 262,316"
            fill={PALETTE.cream}
            stroke={line}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <MiniHeart x={266} y={244} size={34} colour={PALETTE.heartPink} />
        </g>
      )}
      {tote && (
        <g>
          <path
            d="M330 250 C 330 220, 370 220, 370 250"
            fill="none"
            stroke={line}
            strokeWidth={5}
          />
          <rect
            x={316}
            y={248}
            width={68}
            height={84}
            rx={4}
            fill={PALETTE.heartPink}
            stroke={line}
            strokeWidth={5}
          />
          <MiniHeart x={330} y={276} size={40} colour={PALETTE.white} />
        </g>
      )}
    </svg>
  );
}
