import { useId, useRef } from "react";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { plantStatus, sortForToday, statusText, todayProgress } from "../isThirsty";
import { PlantRow } from "./PlantRow";
import type { RootinePlant } from "./plants";
import { useFocusOnMount } from "./useFocusOnMount";

const copy = content.rootine.app;

function greeting(hour: number): string {
  if (hour < 12) return copy.greetings.morning;
  if (hour < 18) return copy.greetings.afternoon;
  return copy.greetings.evening;
}

interface TodayListProps {
  plants: readonly RootinePlant[];
  today: Date;
  focusHeading: boolean;
  onOpen: (id: string) => void;
  onWater: (id: string) => void;
}

/** Greeting, today's progress, then every plant with the thirstiest on top. */
export function TodayList({ plants, today, focusHeading, onOpen, onWater }: TodayListProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useFocusOnMount(headingRef, focusHeading);
  const progressId = useId();
  const { done, total } = todayProgress(plants, today);
  const progressText = total === 0 ? copy.nothingDue : fill(copy.progress, { done, total });

  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm">{greeting(new Date().getHours())}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="font-heading text-5xl leading-none outline-none"
        >
          {copy.todayTitle}
        </h2>
      </div>

      <div className="glass-light rounded-2xl p-3">
        <p id={progressId} className="text-sm font-semibold">
          {progressText}
        </p>
        <div
          role="progressbar"
          aria-labelledby={progressId}
          aria-valuemin={0}
          aria-valuemax={Math.max(total, 1)}
          aria-valuenow={done}
          className="mt-2 h-2 overflow-hidden rounded-full bg-bark/15"
        >
          <div
            className="h-full rounded-full bg-leaf transition-[width] duration-500 motion-reduce:transition-none"
            style={{ width: `${total === 0 ? 100 : (done / total) * 100}%` }}
          />
        </div>
      </div>

      <ul aria-label={copy.listLabel} className="space-y-2">
        {sortForToday(plants, today).map((plant) => {
          const status = plantStatus(plant, today);
          return (
            <li key={plant.id}>
              <PlantRow
                name={plant.name}
                status={status.kind}
                statusLabel={statusText(status, copy.status)}
                onOpen={() => onOpen(plant.id)}
                onWater={() => onWater(plant.id)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
