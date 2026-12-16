import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { findSize, type Fit, type Size } from "./sizeFinder";

const copy = content.shirty.store.finder;

interface SizeFinderPanelProps {
  sizes: readonly Size[];
  inStock: readonly Size[];
  onUse: (size: Size) => void;
}

/** "Find my size": usual size + how roomy → our pick, with a button to use it. */
export function SizeFinderPanel({ sizes, inStock, onUse }: SizeFinderPanelProps) {
  const id = useId();
  const [usual, setUsual] = useState<Size | "">("");
  const [fit, setFit] = useState<Fit>("relaxed");
  const pick = usual ? findSize(usual, fit, inStock) : null;

  return (
    <div className="rounded-[21px] border-2 border-foreground bg-blush p-[21px]">
      <h4 className="font-heading text-xl font-bold">{copy.title}</h4>
      <p id={`${id}-usual`} className="mt-[13px] text-sm font-semibold">
        {copy.usual}
      </p>
      <ToggleGroup
        type="single"
        value={usual}
        onValueChange={(value) => setUsual(value as Size | "")}
        aria-labelledby={`${id}-usual`}
        spacing={2}
        className="mt-[8px] flex flex-wrap"
      >
        {sizes
          .filter((size) => inStock.includes(size))
          .map((size) => (
            <ToggleGroupItem key={size} value={size} variant="pill" className="min-w-11">
              {size}
            </ToggleGroupItem>
          ))}
      </ToggleGroup>
      <p id={`${id}-fit`} className="mt-[13px] text-sm font-semibold">
        {copy.fit}
      </p>
      <ToggleGroup
        type="single"
        value={fit}
        onValueChange={(value) => value && setFit(value as Fit)}
        aria-labelledby={`${id}-fit`}
        spacing={2}
        className="mt-[8px] flex flex-wrap"
      >
        <ToggleGroupItem value="relaxed" variant="pill">
          {copy.fits.relaxed}
        </ToggleGroupItem>
        <ToggleGroupItem value="roomy" variant="pill">
          {copy.fits.roomy}
        </ToggleGroupItem>
      </ToggleGroup>
      <div aria-live="polite" className="mt-[13px]">
        {pick && (
          <div className="flex flex-wrap items-center gap-[13px]">
            <div>
              <p className="font-heading text-xl font-bold">
                {fill(copy.pick, { size: pick.size })}
              </p>
              <p className="text-sm">
                {pick.sizedUp
                  ? copy.sizedUp
                  : pick.capped
                    ? fill(copy.capped, { size: pick.size })
                    : copy.same}
              </p>
            </div>
            <Button
              className="min-h-11 rounded-full font-semibold"
              onClick={() => onUse(pick.size)}
            >
              {fill(copy.use, { size: pick.size })}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
