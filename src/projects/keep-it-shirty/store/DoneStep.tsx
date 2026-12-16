import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { HeartMark } from "../HeartMark";
import { PALETTE } from "../tokens";

const copy = content.shirty.store.done;

interface DoneStepProps {
  name: string;
  pin: string;
  headingRef: React.Ref<HTMLHeadingElement>;
  onAgain: () => void;
}

/** Pink confirmation with the heart mark. */
export function DoneStep({ name, pin, headingRef, onAgain }: DoneStepProps) {
  return (
    <div className="m-[21px] flex flex-col items-center rounded-[34px] bg-primary p-[34px] text-center text-primary-foreground md:m-[34px] md:p-[55px]">
      <HeartMark className="w-[130px] text-white" holeColour={PALETTE.heartPink} />
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-[21px] font-heading text-[42px] leading-none font-black outline-none"
      >
        {copy.title}
      </h3>
      <p className="mt-[13px] max-w-md text-lg">{fill(copy.body, { name: name.trim(), pin })}</p>
      <Button
        variant="outline"
        className="mt-[21px] min-h-11 rounded-full border-2 border-white bg-transparent font-semibold text-white hover:bg-white/15 hover:text-white"
        onClick={onAgain}
      >
        {copy.again}
      </Button>
    </div>
  );
}
