import { Card } from "@/components/ui/card";
import { content } from "@/content";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { HomeSection } from "./HomeSection";

/** Spec §2 item 6: role, company and dates on translucent night cards; they stack on phones. */
export function ExperienceSection() {
  return (
    <HomeSection section="experience" heading="ink">
      <ul className="grid gap-5 md:grid-cols-3 md:gap-8">
        {content.experience.map((job) => (
          <li key={`${job.company}-${job.dates}`}>
            <Card
              className="h-full gap-2 rounded-none border-[3px] border-exp-border bg-exp-card p-5 text-night-text shadow-none"
              {...AVOID_MARKER}
            >
              <h3 className="font-pixel text-xl font-bold text-white">{job.role}</h3>
              <p className="text-sm leading-relaxed">
                {job.company} · {job.dates}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
