import { useEffect, useRef, useState } from "react";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { cn } from "@/lib/utils";
import { HeartMark } from "../HeartMark";
import { shirtyProject } from "../project";
import type { ShirtColour } from "../tokens";
import { AddressStep } from "./AddressStep";
import { BagStep } from "./BagStep";
import type { Address } from "./checkAddress";
import { DoneStep } from "./DoneStep";
import { ProductStep } from "./ProductStep";
import type { Size } from "./sizeFinder";

const copy = content.shirty.store;
const STEPS = ["shirt", "bag", "address", "done"] as const;
type Step = (typeof STEPS)[number];

/** Shirt → Bag → Address → Done, as a pill stepper. */
function Stepper({ step }: { step: Step }) {
  return (
    <ol aria-label={copy.stepsLabel} className="flex flex-wrap gap-[8px]">
      {STEPS.map((s) => {
        const current = s === step;
        return (
          <li
            key={s}
            aria-current={current ? "step" : undefined}
            className={cn(
              "rounded-full border-2 border-foreground px-[13px] py-[4px] text-xs font-semibold",
              current && "bg-foreground text-background",
            )}
          >
            {copy.steps[s]}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * The working shop in a browser frame. Past the product page the steps go
 * full screen on phones (spec §2c), and focus moves to each step's heading.
 */
export function Storefront() {
  const [step, setStep] = useState<Step>("shirt");
  const [colour, setColour] = useState<ShirtColour>("heartPink");
  const [size, setSize] = useState<Size | "">("");
  const [address, setAddress] = useState<Address | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    // Skip the first render, so the page doesn't jump to the shop on load.
    if (!moved.current) return;
    headingRef.current?.focus();
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  return (
    <section
      aria-label={copy.label}
      className={cn(
        "overflow-clip rounded-[21px] border-2 border-foreground bg-card md:shadow-[8px_8px_0_var(--foreground)]",
        step !== "shirt" &&
          "max-md:fixed max-md:inset-0 max-md:z-50 max-md:overflow-y-auto max-md:rounded-none max-md:border-0 max-md:pt-[env(safe-area-inset-top)]",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-[13px] border-b-2 border-foreground px-[21px] py-[13px]">
        <p className="flex items-center gap-[8px] font-heading text-xl font-black">
          <HeartMark className="w-[34px]" />
          {shirtyProject.brand}
        </p>
        <Stepper step={step} />
      </div>
      {step === "shirt" && (
        <ProductStep
          colour={colour}
          size={size}
          onColour={setColour}
          onSize={setSize}
          onAdd={() => go("bag")}
          headingRef={headingRef}
        />
      )}
      {step === "bag" && size && (
        <BagStep
          colour={colour}
          size={size}
          headingRef={headingRef}
          onBack={() => go("shirt")}
          onCheckout={() => go("address")}
        />
      )}
      {step === "address" && (
        <AddressStep
          headingRef={headingRef}
          onBack={() => go("bag")}
          onDone={(value) => {
            setAddress(value);
            go("done");
          }}
        />
      )}
      {step === "done" && address && (
        <DoneStep
          name={address.name}
          pin={address.pin}
          headingRef={headingRef}
          onAgain={() => {
            setSize("");
            setAddress(null);
            go("shirt");
          }}
        />
      )}
      <p className="sr-only" aria-live="polite">
        {fill(copy.stepCurrent, { step: copy.steps[step] })}
      </p>
    </section>
  );
}
