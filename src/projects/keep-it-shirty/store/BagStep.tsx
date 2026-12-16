import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { Shirt } from "../Shirt";
import type { ShirtColour } from "../tokens";
import type { Size } from "./sizeFinder";

const copy = content.shirty.store;

interface BagStepProps {
  colour: ShirtColour;
  size: Size;
  headingRef: React.Ref<HTMLHeadingElement>;
  onBack: () => void;
  onCheckout: () => void;
}

export function BagStep({ colour, size, headingRef, onBack, onCheckout }: BagStepProps) {
  return (
    <div className="mx-auto max-w-xl p-[21px] md:p-[34px]">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-[42px] font-black outline-none"
      >
        {copy.bag.title}
      </h3>
      <div className="mt-[21px] flex items-center gap-[21px] rounded-[21px] border-2 border-foreground bg-card p-[13px]">
        <div className="w-[89px] shrink-0 rounded-[13px] bg-blush p-[8px]">
          <Shirt colour={colour} />
        </div>
        <div>
          <p className="font-semibold">
            {fill(copy.bag.item, {
              name: copy.product.name,
              colour: content.shirty.colours[colour],
              size,
            })}
          </p>
          <p className="text-sm">{copy.product.price}</p>
        </div>
      </div>
      <p className="mt-[13px] text-sm font-semibold">{copy.bag.perks}</p>
      <div className="mt-[21px] flex flex-wrap gap-[13px]">
        <Button
          variant="outline"
          className="min-h-11 rounded-full border-2 border-foreground font-semibold"
          onClick={onBack}
        >
          {copy.bag.keepShopping}
        </Button>
        <Button className="min-h-11 rounded-full font-semibold" onClick={onCheckout}>
          {copy.bag.checkout}
        </Button>
      </div>
    </div>
  );
}
