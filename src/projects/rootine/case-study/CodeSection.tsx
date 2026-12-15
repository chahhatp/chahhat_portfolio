import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { GithubLink } from "@/site/caseStudy/GithubLink";
import { PROTOTYPE_ID } from "./RootineHero";
import { SectionHeading } from "./SectionHeading";
import { GLASS_CARD } from "./styles";

const copy = content.rootine.code;

/** The real logic and the glass token, with links to the code and back up to the phone. */
export function CodeSection() {
  return (
    <section className={`${GLASS_CARD} grid gap-8 md:grid-cols-2 md:p-12`}>
      <div>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <p className="max-w-[48ch] text-sm leading-relaxed">{copy.body}</p>
        <div className="mt-6 flex flex-col items-start gap-3">
          <GithubLink
            label={copy.link}
            url={content.rootine.codeUrl}
            variant="secondary"
            buttonClassName="rounded-full"
          />
          <Button asChild variant="glass" className="rounded-full">
            <a href={`#${PROTOTYPE_ID}`}>{copy.prototypeLink}</a>
          </Button>
        </div>
      </div>
      <pre className="self-center overflow-x-auto rounded-2xl bg-bark p-5 font-code text-xs leading-relaxed text-linen md:text-sm">
        <code>{copy.snippet}</code>
      </pre>
    </section>
  );
}
