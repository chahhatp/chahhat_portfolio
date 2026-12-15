import type { Pixel } from "./pixels";

interface PixelSpriteProps {
  pixels: readonly Pixel[];
  /** Screen px per art pixel. */
  scale: number;
  className?: string;
}

/** A small decorative sprite drawn as crisp SVG squares, for places without a canvas. */
export function PixelSprite({ pixels, scale, className }: PixelSpriteProps) {
  const xs = pixels.map((p) => p.x);
  const ys = pixels.map((p) => p.y);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const width = Math.max(...xs) - minX + 1;
  const height = Math.max(...ys) - minY + 1;
  return (
    <svg
      viewBox={`${minX} ${minY} ${width} ${height}`}
      width={width * scale}
      height={height * scale}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {pixels.map((p) => (
        <rect
          key={`${p.x},${p.y}`}
          x={p.x}
          y={p.y}
          width={1}
          height={1}
          fill={p.color}
          fillOpacity={p.alpha}
        />
      ))}
    </svg>
  );
}
