import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { content } from "@/content";

interface VisualFigureProps {
  caption: string;
  children: ReactNode;
  /**
   * Mockups are pictures of a UI, so by default the drawing is one image
   * named by its caption. Pass false for real text a reader may want (code).
   */
  picture?: boolean;
}

/**
 * A recreated visual: drawing, caption and a "Sample data" tag. Mockups reflow to
 * fit a phone; code keeps its lines and scrolls sideways instead.
 */
export function VisualFigure({ caption, children, picture = true }: VisualFigureProps) {
  return (
    <figure className="border-4 border-foreground bg-background">
      <div className="overflow-x-auto p-4">
        <div
          role={picture ? "img" : undefined}
          aria-label={picture ? caption : undefined}
          className={picture ? "w-full" : "w-max min-w-full"}
        >
          {children}
        </div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t-4 border-foreground px-4 py-2 text-sm">
        <span>{caption}</span>
        <Badge variant="chip">{content.caseStudy.sampleData}</Badge>
      </figcaption>
    </figure>
  );
}
