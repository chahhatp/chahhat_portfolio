import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { content } from "@/content";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { HomeSection } from "./HomeSection";
import { PIXEL_CARD } from "./homeStyles";

type SkillGroup = keyof typeof content.skills;

/** Chip colour per card (spec §2 item 4). */
const CHIP_COLOURS: Record<SkillGroup, string> = {
  fullstack: "bg-chip-blue",
  design: "bg-chip-pink",
  ai: "bg-chip-green",
};

const GROUPS = Object.keys(CHIP_COLOURS) as SkillGroup[];

/** Spec §2 item 4: three cream cards of skill chips; they stack on phones. */
export function SkillsSection() {
  return (
    <HomeSection section="skills" heading="skills">
      <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
        {GROUPS.map((group) => (
          <li key={group}>
            <Card className={`${PIXEL_CARD} h-full gap-4 p-5 md:p-7`} {...AVOID_MARKER}>
              <h3 className="font-pixel text-2xl font-bold">{content.home.skillGroups[group]}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={content.home.skillGroups[group]}>
                {content.skills[group].map((skill) => (
                  <li key={skill}>
                    <Badge
                      variant="chip"
                      className={`border-2 text-xs whitespace-normal ${CHIP_COLOURS[group]}`}
                    >
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
