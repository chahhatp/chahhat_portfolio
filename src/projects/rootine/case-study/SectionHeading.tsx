import { cn } from "@/lib/utils";
import { EYEBROW } from "./styles";

interface SectionHeadingProps {
  eyebrow: string;
  title?: string;
}

/** Small caps eyebrow plus a big Instrument Serif title. Without a title, the eyebrow is the h2. */
export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  if (!title) return <h2 className={cn(EYEBROW, "mb-6")}>{eyebrow}</h2>;
  return (
    <div className="mb-8">
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 className="mt-3 font-heading text-5xl leading-none text-balance md:text-6xl">{title}</h2>
    </div>
  );
}
