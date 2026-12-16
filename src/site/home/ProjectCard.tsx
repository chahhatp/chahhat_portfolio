import { Link } from "react-router";
import { Card } from "@/components/ui/card";
import { content } from "@/content";
import { assetUrl } from "@/lib/assetUrl";
import { cn } from "@/lib/utils";
import { AVOID_MARKER } from "@/site/creatures/markers";
import type { CARD_TONES } from "./homeStyles";

type Project = (typeof content.projects)[number];

interface ProjectCardProps {
  project: Project;
  tone: (typeof CARD_TONES)[number];
}

/**
 * Night card with the pixel cover, title, meta and one-line result. The
 * "View case study" link stretches over the card, so the whole card is clickable;
 * it sits at the bottom (mt-auto) so links line up across a row of cards.
 */
export function ProjectCard({ project, tone }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "group relative h-full gap-0 rounded-none border-4 bg-night-card p-4 text-night-text shadow-none transition-transform focus-within:-translate-y-1 hover:-translate-y-1 hover:animate-shimmer md:p-5",
        tone.border,
      )}
      {...AVOID_MARKER}
    >
      <img
        src={assetUrl(project.cover)}
        alt=""
        width={320}
        height={180}
        loading="lazy"
        className="aspect-video w-full [image-rendering:pixelated]"
      />
      <h4 className="mt-4 font-pixel text-xl font-bold text-white">{project.title}</h4>
      <p className="mt-2 text-xs leading-relaxed">{project.meta}</p>
      <p className="mt-3 mb-3 text-sm leading-snug font-bold text-white">{project.result}</p>
      <Link
        to={project.route}
        className={cn(
          "mt-auto inline-flex min-h-11 items-center self-start text-sm underline underline-offset-4 outline-none after:absolute after:inset-0 focus-visible:ring-4 focus-visible:ring-white",
          tone.text,
        )}
      >
        {content.home.viewCaseStudy}
        <span className="sr-only">: {project.title}</span>
      </Link>
    </Card>
  );
}
