import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const copy = content.posterStudio.flow;

/** The user flow, as chips from the first pick to export. */
export function FlowSection() {
  const last = copy.steps.length - 1;
  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} />
      <ol aria-label={copy.label} className="flex flex-wrap items-center gap-2">
        {copy.steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <Badge
              variant="chip"
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm",
                i === last && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {step}
            </Badge>
            {i < last && <ArrowRight aria-hidden="true" className="size-4" />}
          </li>
        ))}
      </ol>
    </section>
  );
}
