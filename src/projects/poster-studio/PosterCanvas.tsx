import { useMemo, type Ref } from "react";
import { content } from "@/content";
import { goldenGuides, POSTER_HEIGHT, POSTER_WIDTH, TEXT_LAYOUT } from "./layout";
import { PALETTES } from "./palettes";
import { drawPattern } from "./patterns";
import type { PosterSettings, Shape } from "./patterns/types";
import { caption } from "./posterFile";

const copy = content.posterStudio.tool;

interface PosterCanvasProps {
  settings: PosterSettings;
  showGuides: boolean;
  ref?: Ref<SVGSVGElement>;
}

function ShapeElement({ shape }: { shape: Shape }) {
  if (shape.kind === "circle") {
    return <circle cx={shape.cx} cy={shape.cy} r={shape.r} fill={shape.fill} />;
  }
  return (
    <path
      d={shape.d}
      fill={shape.fill ?? "none"}
      stroke={shape.stroke}
      strokeWidth={shape.strokeWidth}
      strokeLinecap="round"
    />
  );
}

/**
 * The live A-ratio poster as SVG: pattern, title and "No. 0042 · pattern ·
 * palette". Text and guides are marked `data-export="skip"`: the PNG export
 * draws the text itself, since an SVG loaded as an image can't use web fonts.
 */
export function PosterCanvas({ settings, showGuides, ref }: PosterCanvasProps) {
  const { pattern, palette, density, seed, title } = settings;
  const shapes = useMemo(
    () => drawPattern({ pattern, palette, density, seed, title: "" }),
    [pattern, palette, density, seed],
  );
  const colors = PALETTES[palette];
  const label = caption(seed, copy.patterns[pattern], copy.palettes[palette]);
  const guides = goldenGuides(POSTER_WIDTH, POSTER_HEIGHT);

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${POSTER_WIDTH} ${POSTER_HEIGHT}`}
      role="img"
      aria-label={`${copy.posterLabel}: ${title ? `${title}, ` : ""}${label}`}
      className="block h-auto w-full"
    >
      <rect width={POSTER_WIDTH} height={POSTER_HEIGHT} fill={colors.background} />
      <g>
        {shapes.map((shape, i) => (
          <ShapeElement key={i} shape={shape} />
        ))}
      </g>
      <g data-export="skip" fill={colors.text}>
        <text
          x={TEXT_LAYOUT.x}
          y={TEXT_LAYOUT.titleY}
          fontFamily="'Bricolage Grotesque', sans-serif"
          fontWeight={700}
          fontSize={TEXT_LAYOUT.titleSize}
        >
          {title}
        </text>
        <text
          x={TEXT_LAYOUT.x}
          y={TEXT_LAYOUT.captionY}
          fontFamily="'IBM Plex Mono', monospace"
          fontSize={TEXT_LAYOUT.captionSize}
        >
          {label}
        </text>
      </g>
      {showGuides && (
        <g
          data-export="skip"
          stroke={colors.text}
          strokeWidth={3}
          strokeDasharray="14 10"
          opacity={0.7}
        >
          {guides.vertical.map((x) => (
            <line key={`v${x}`} x1={x} x2={x} y1={0} y2={POSTER_HEIGHT} />
          ))}
          {guides.horizontal.map((y) => (
            <line key={`h${y}`} x1={0} x2={POSTER_WIDTH} y1={y} y2={y} />
          ))}
        </g>
      )}
    </svg>
  );
}
