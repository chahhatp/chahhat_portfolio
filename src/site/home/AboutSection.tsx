import { Card } from "@/components/ui/card";
import { content } from "@/content";
import { AVOID_MARKER } from "@/site/creatures/markers";
import { HomeSection } from "./HomeSection";
import { headingId, PIXEL_CARD } from "./homeStyles";

const facts = content.home.quickFacts;
const FACT_KEYS = ["basedIn", "education", "experience", "openTo"] as const;

/** Spec §2 item 3: cream card with two paragraphs, and the "Quick facts" box beside them. */
export function AboutSection() {
  return (
    <HomeSection section="about">
      <Card
        className={`${PIXEL_CARD} grid gap-8 p-5 md:grid-cols-[3fr_2fr] md:gap-12 md:p-12`}
        {...AVOID_MARKER}
      >
        <div>
          <h2 id={headingId("about")} className="font-pixel text-3xl font-bold md:text-4xl">
            {content.sections.about}
          </h2>
          {content.about.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 text-sm leading-relaxed md:text-base md:leading-loose"
            >
              {paragraph}
            </p>
          ))}
        </div>
        <aside
          aria-labelledby="quick-facts-heading"
          className="self-start border-4 border-foreground bg-facts p-5 md:min-h-full md:p-6"
        >
          <h3 id="quick-facts-heading" className="font-pixel text-xl">
            {facts.title}
          </h3>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed">
            {FACT_KEYS.map((key) => (
              <div key={key}>
                <dt className="inline">{facts[key]}: </dt>
                <dd className="inline">{content.quickFacts[key]}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Card>
    </HomeSection>
  );
}
