import { ChevronLeft } from "lucide-react";
import { useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { moisture, plantStatus, statusText } from "../isThirsty";
import { PotIcon } from "./PotIcon";
import type { RootinePlant } from "./plants";
import { useFocusOnMount } from "./useFocusOnMount";

const copy = content.rootine.app;

interface PlantDetailProps {
  plant: RootinePlant;
  today: Date;
  onBack: () => void;
  onWater: () => void;
}

/** One plant's page: moisture, the care basics, a tip and Water now. */
export function PlantDetail({ plant, today, onBack, onWater }: PlantDetailProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useFocusOnMount(headingRef, true);
  const moistureId = useId();
  const status = plantStatus(plant, today);
  const percent = moisture(plant, today);
  const facts = [
    [copy.detail.every, fill(copy.detail.days, { n: plant.everyDays })],
    [copy.detail.amount, plant.amount],
    [copy.detail.light, plant.light],
  ] as const;

  return (
    <div className="space-y-3">
      <Button variant="glass" onClick={onBack} className="rounded-full pl-2">
        <ChevronLeft aria-hidden="true" />
        {copy.detail.back}
      </Button>

      <div className="flex items-center gap-3">
        <PotIcon className="size-14 bg-linen/80" />
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-4xl leading-none outline-none"
          >
            {plant.name}
          </h2>
          <p className="mt-1 text-sm">{statusText(status, copy.status)}</p>
        </div>
      </div>

      <div className="glass-light rounded-2xl p-4">
        <p id={moistureId} className="text-sm font-semibold">
          {copy.detail.moisture}{" "}
          <span className="font-normal text-muted-foreground">· {copy.detail.moistureNote}</span>
        </p>
        <p className="mt-1 font-heading text-4xl leading-none">{percent}%</p>
        <div
          role="meter"
          aria-labelledby={moistureId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="mt-2 h-2 overflow-hidden rounded-full bg-bark/15"
        >
          <div className="h-full rounded-full bg-leaf" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-2">
        {facts.map(([term, value]) => (
          <div key={term} className="glass-light rounded-2xl p-3">
            <dt className="text-xs text-muted-foreground">{term}</dt>
            <dd className="mt-1 text-sm font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="glass-light rounded-2xl p-3">
        <h3 className="text-xs text-muted-foreground">{copy.detail.tip}</h3>
        <p className="mt-1 text-sm">{plant.tip}</p>
      </div>

      <Button
        variant="secondary"
        onClick={onWater}
        disabled={status.kind === "done"}
        className="min-h-11 w-full rounded-full disabled:border disabled:border-linen disabled:bg-transparent disabled:text-linen disabled:opacity-100"
      >
        {status.kind === "done" ? copy.detail.wateredNow : copy.detail.waterNow}
      </Button>
    </div>
  );
}
