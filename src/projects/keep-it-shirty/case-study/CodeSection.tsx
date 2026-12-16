import { content } from "@/content";
import { GithubLink } from "@/site/caseStudy/GithubLink";
import { EYEBROW } from "./styles";

const copy = content.shirty.code;

/** "From brand to code": the φ tokens and a link to the storefront's folder. */
export function CodeSection() {
  return (
    <section
      aria-labelledby="code-title"
      className="grid gap-[34px] rounded-[34px] bg-forest p-[21px] text-cream md:p-[55px] lg:grid-cols-[1.6fr_1fr]"
    >
      <div className="min-w-0">
        <p className={`${EYEBROW} text-tint-3`}>{copy.eyebrow}</p>
        <h2 id="code-title" className="mt-[13px] font-heading text-[42px] leading-tight font-black">
          {copy.title}
        </h2>
        <p className="mt-[13px] leading-relaxed">{copy.body}</p>
        <pre className="mt-[21px] overflow-x-auto rounded-[21px] bg-code-ground p-[21px] font-code text-xs leading-relaxed text-tint-4 md:text-sm">
          <code>{copy.snippet}</code>
        </pre>
      </div>
      <div className="self-center rounded-[21px] bg-cream p-[34px] text-forest shadow-[5px_5px_0_var(--heart)]">
        <h3 className="font-heading text-[26px] leading-tight font-black">{copy.cardTitle}</h3>
        <p className="mt-[13px] text-sm leading-relaxed">{copy.cardBody}</p>
        <GithubLink
          label={copy.link}
          url={content.shirty.codeUrl}
          buttonClassName="mt-[21px] rounded-full font-semibold"
        />
      </div>
    </section>
  );
}
