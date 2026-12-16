import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { ColourSwatch } from "../ColourSwatch";
import { Shirt } from "../Shirt";
import { SHIRT_ORDER, type ShirtColour } from "../tokens";
import { SizeFinderPanel } from "./SizeFinderPanel";
import { IN_STOCK, SIZES, type Size } from "./sizeFinder";

const copy = content.shirty.store.product;
const colours = content.shirty.colours;

interface ProductStepProps {
  colour: ShirtColour;
  size: Size | "";
  onColour: (colour: ShirtColour) => void;
  onSize: (size: Size | "") => void;
  onAdd: () => void;
  headingRef: React.Ref<HTMLHeadingElement>;
}

/** Product page: colour dots, size chips (XXL sold out but shown), size finder, Add to bag. */
export function ProductStep({
  colour,
  size,
  onColour,
  onSize,
  onAdd,
  headingRef,
}: ProductStepProps) {
  const id = useId();
  const [finderOpen, setFinderOpen] = useState(false);
  const [error, setError] = useState(false);
  const sizesRef = useRef<HTMLDivElement>(null);

  const add = () => {
    if (!size) {
      setError(true);
      sizesRef.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      return;
    }
    onAdd();
  };
  const chooseSize = (value: Size | "") => {
    onSize(value);
    if (value) setError(false);
  };

  return (
    <div className="grid md:grid-cols-2">
      <div className="flex items-center justify-center bg-blush p-[34px] md:row-span-2 md:p-[55px]">
        <Shirt
          colour={colour}
          label={fill(copy.art, { colour: colours[colour] })}
          className="max-w-[340px]"
        />
      </div>
      <div className="p-[21px] md:p-[34px]">
        <p className="text-xs font-semibold tracking-[0.18em] text-pink-ink uppercase">
          {copy.collection}
        </p>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-[8px] font-heading text-[42px] leading-none font-black outline-none"
        >
          {copy.name}
        </h3>
        <p className="mt-[13px] text-sm">
          <span className="text-lg font-bold">{copy.price}</span> · {copy.fabric}
        </p>
        <p id={`${id}-colour`} className="mt-[21px] text-sm font-semibold">
          {fill(copy.colour, { colour: colours[colour] })}
        </p>
        <ToggleGroup
          type="single"
          value={colour}
          onValueChange={(value) => value && onColour(value as ShirtColour)}
          aria-labelledby={`${id}-colour`}
          spacing={2}
          className="mt-[8px] flex flex-wrap"
        >
          {SHIRT_ORDER.map((key) => (
            <ToggleGroupItem
              key={key}
              value={key}
              aria-label={colours[key]}
              className="size-11 rounded-full p-0 data-[state=on]:bg-transparent data-[state=on]:ring-2 data-[state=on]:ring-foreground data-[state=on]:ring-offset-2"
            >
              <ColourSwatch colour={key} className="size-8" />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="mt-[21px] flex flex-wrap items-center justify-between gap-2">
          <p id={`${id}-size`} className="text-sm font-semibold">
            {copy.size}
          </p>
          <Button
            variant="link"
            className="min-h-11 px-0 font-semibold text-pink-ink underline"
            aria-expanded={finderOpen}
            aria-controls={`${id}-finder`}
            onClick={() => setFinderOpen((open) => !open)}
          >
            {copy.findSize}
          </Button>
        </div>
        <ToggleGroup
          ref={sizesRef}
          type="single"
          value={size}
          onValueChange={(value) => chooseSize(value as Size | "")}
          aria-labelledby={`${id}-size`}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={error || undefined}
          spacing={2}
          className="flex flex-wrap"
        >
          {SIZES.map((s) => {
            const soldOut = !IN_STOCK.includes(s);
            return (
              <ToggleGroupItem
                key={s}
                value={s}
                disabled={soldOut}
                aria-label={soldOut ? fill(copy.soldOut, { size: s }) : s}
                variant="pill"
                className="min-w-[52px] rounded-[13px] px-3 disabled:border-dashed disabled:bg-muted disabled:line-through disabled:opacity-100"
              >
                {s}
              </ToggleGroupItem>
            );
          })}
        </ToggleGroup>
        <div id={`${id}-finder`} hidden={!finderOpen} className="mt-[13px]">
          {finderOpen && (
            <SizeFinderPanel
              sizes={SIZES}
              inStock={IN_STOCK}
              onUse={(picked) => {
                chooseSize(picked);
                setFinderOpen(false);
              }}
            />
          )}
        </div>
        {error && (
          <p id={`${id}-error`} className="mt-[13px] text-sm font-semibold text-destructive">
            {copy.sizeError}
          </p>
        )}
      </div>
      {/* On phones this bar sticks to the bottom of the screen while the product is in view. */}
      <div className="sticky bottom-0 z-10 border-t-2 border-foreground bg-card p-[13px] pb-[calc(13px+env(safe-area-inset-bottom))] md:static md:col-start-2 md:border-0 md:px-[34px] md:pt-0 md:pb-[34px]">
        <Button className="min-h-[52px] w-full rounded-full text-lg font-semibold" onClick={add}>
          {copy.addToBag}
        </Button>
        <p className="mt-[13px] text-sm font-semibold">{copy.returns}</p>
      </div>
    </div>
  );
}
