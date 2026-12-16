import { content } from "@/content";
import { HomeSection } from "./HomeSection";
import { CARD_TONES } from "./homeStyles";
import { ProjectCard } from "./ProjectCard";

type Group = keyof typeof content.home.groups;
const GROUPS: readonly Group[] = ["work", "personal"];

/** Projects shown on the home grid; `home.hiddenProjects` keeps a case study off it for now. */
const shown = content.projects.filter((p) => !content.home.hiddenProjects.includes(p.slug));

/** Spec §2 item 5: "Office projects" and "Personal projects", then "Also built". */
export function WorkSection() {
  return (
    <HomeSection section="work" heading="ink">
      <p className="-mt-3 mb-8 text-sm text-white [text-shadow:1px_1px_0_var(--foreground)]">
        {content.home.workSubtitle}
      </p>
      {GROUPS.map((group, groupIndex) => {
        const projects = shown.filter((p) => p.group === group);
        const copy = content.home.groups[group];
        return (
          <section key={group} aria-labelledby={`${group}-projects`} className="mb-10">
            <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3
                id={`${group}-projects`}
                className="font-pixel text-2xl font-bold text-white text-shadow-ink md:text-3xl"
              >
                {copy.title}
              </h3>
              <p className="text-sm text-white [text-shadow:1px_1px_0_var(--foreground)]">
                {copy.subtitle}
              </p>
            </div>
            <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
              {projects.map((project, i) => (
                <li key={project.slug}>
                  <ProjectCard
                    project={project}
                    tone={CARD_TONES[(groupIndex * 3 + i) % CARD_TONES.length]}
                  />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="max-w-[72ch] text-sm leading-relaxed text-white [text-shadow:1px_1px_0_var(--foreground)]">
        {content.home.alsoBuilt} {content.alsoBuilt.join(" · ")}
      </p>
    </HomeSection>
  );
}
