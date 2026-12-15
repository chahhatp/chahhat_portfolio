import { content } from "@/content";
import { EYEBROW, GLASS_CARD } from "./styles";

/** The problem, the research and the goal, as three dark glass cards. */
export function ProblemSection() {
  return (
    <section aria-label={content.caseStudy.sections.problem}>
      <ul className="grid gap-5 md:grid-cols-3">
        {content.rootine.problem.map((card) => (
          <li key={card.eyebrow} className={GLASS_CARD}>
            <h2 className={EYEBROW}>{card.eyebrow}</h2>
            <p className="mt-3 font-heading text-4xl leading-none">{card.title}</p>
            <p className="mt-4 text-sm leading-relaxed">{card.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
