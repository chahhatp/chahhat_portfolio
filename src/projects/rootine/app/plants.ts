import { content } from "@/content";
import { daysAgo, toIsoDate, type Plant } from "../isThirsty";

/** A plant in the prototype: the schedule plus the care notes shown on its page. */
export interface RootinePlant extends Plant {
  readonly amount: string;
  readonly light: string;
  readonly tip: string;
}

/** The interval choices in Add plant (spec: 3 / 5 / 7 / 14 days). */
export const INTERVALS = [3, 5, 7, 14] as const;
export type Interval = (typeof INTERVALS)[number];

/** The demo garden, dated relative to `today` so it always opens with work to do. */
export function demoGarden(today: Date): RootinePlant[] {
  return content.rootine.app.demoPlants.map(({ wateredDaysAgo, ...plant }, i) => ({
    ...plant,
    id: `demo-${i}`,
    lastWatered: daysAgo(today, wateredDaysAgo),
  }));
}

/** A plant from the Add form. Its schedule starts today. */
export function newPlant(id: string, name: string, everyDays: Interval, today: Date): RootinePlant {
  return {
    id,
    name: name.trim(),
    everyDays,
    lastWatered: toIsoDate(today),
    ...content.rootine.app.add.newPlant,
  };
}
