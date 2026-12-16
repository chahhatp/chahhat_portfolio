import { content } from "@/content";
import { Storefront } from "../store/Storefront";
import { SectionHeading } from "./SectionHeading";

const copy = content.shirty.store;

export function StoreSection() {
  return (
    <section aria-labelledby="store-title">
      <SectionHeading id="store-title" eyebrow={copy.eyebrow} title={copy.title} />
      <p className="mb-[21px] max-w-[62ch] text-lg leading-relaxed">{copy.intro}</p>
      <Storefront />
    </section>
  );
}
