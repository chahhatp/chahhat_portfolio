import { EYEBROW, TITLE } from "./styles";

interface SectionHeadingProps {
  eyebrow: string;
  title?: string;
  id?: string;
}

/** Pink-ink eyebrow plus a big Fraunces title. Without a title, the eyebrow is the h2. */
export function SectionHeading({ eyebrow, title, id }: SectionHeadingProps) {
  if (!title) {
    return (
      <h2 id={id} className={`${EYEBROW} mb-[21px]`}>
        {eyebrow}
      </h2>
    );
  }
  return (
    <div className="mb-[21px] md:mb-[34px]">
      <p className={EYEBROW}>{eyebrow}</p>
      <h2 id={id} className={`${TITLE} mt-[13px]`}>
        {title}
      </h2>
    </div>
  );
}
