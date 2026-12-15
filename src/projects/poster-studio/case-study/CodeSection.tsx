import { content } from "@/content";
import { GithubLink } from "@/site/caseStudy/GithubLink";
import { SectionHeading } from "./SectionHeading";

const copy = content.posterStudio.code;

/** Dark panel: why the same seed gives the same poster, the component tree and the pure call. */
export function CodeSection() {
  return (
    <section className="grid gap-8 rounded-lg bg-foreground p-6 text-background md:grid-cols-2 md:p-12">
      <div>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} onDark />
        <p className="max-w-[48ch] text-sm leading-relaxed">{copy.body}</p>
        <GithubLink
          label={copy.link}
          url={content.posterStudio.codeUrl}
          variant="highlight"
          className="mt-6"
        />
      </div>
      <pre className="overflow-x-auto rounded-lg bg-background/10 p-5 font-code text-xs leading-relaxed md:text-sm">
        <code>{copy.snippet}</code>
      </pre>
    </section>
  );
}
