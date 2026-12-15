import { cn } from "@/lib/utils";
import { EYEBROW } from "./styles";

interface SectionHeadingProps {
  eyebrow: string;
  title?: string;
  /** For dark panels: the eyebrow uses the yellow highlight. */
  onDark?: boolean;
}

/** Small blue eyebrow plus a big Bricolage heading. Without a title, the eyebrow is the h2. */
export function SectionHeading({ eyebrow, title, onDark = false }: SectionHeadingProps) {
  const eyebrowClass = cn(EYEBROW, onDark && "text-highlight");
  if (!title) return <h2 className={cn(eyebrowClass, "mb-6")}>{eyebrow}</h2>;
  return (
    <div className="mb-8">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className="mt-3 font-heading text-4xl leading-none font-extrabold tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
    </div>
  );
}
