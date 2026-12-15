/**
 * Rootine's watering schedule: pure functions, no React, no clock.
 * Every function takes `today` so tests (and the demo) control the date.
 */

/** A calendar date as `YYYY-MM-DD`. Days, not instants, so time zones can't shift a plant by a day. */
export type IsoDate = string;

export interface Plant {
  readonly id: string;
  readonly name: string;
  /** Water every N days (at least 1). */
  readonly everyDays: number;
  readonly lastWatered: IsoDate;
}

export type PlantStatus =
  | { readonly kind: "late"; readonly days: number }
  | { readonly kind: "due" }
  | { readonly kind: "upcoming"; readonly days: number }
  | { readonly kind: "done" };

/** The words for each status. `{n}` is replaced with the number of days. */
export interface StatusCopy {
  readonly late: { readonly one: string; readonly other: string };
  readonly due: string;
  readonly upcoming: { readonly one: string; readonly other: string };
  readonly done: string;
}

const MS_PER_DAY = 86_400_000;

/** The local calendar date of `date`, as `YYYY-MM-DD`. */
export function toIsoDate(date: Date): IsoDate {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** `days` calendar days before `today`. */
export function daysAgo(today: Date, days: number): IsoDate {
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);
  return toIsoDate(date);
}

function dayNumber(iso: IsoDate): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / MS_PER_DAY;
}

/** Whole days since the plant was last watered (0 = today). */
export function daysSince(lastWatered: IsoDate, today: Date): number {
  return dayNumber(toIsoDate(today)) - dayNumber(lastWatered);
}

/** True when the plant is due today or late. */
export function isThirsty(plant: Plant, today: Date): boolean {
  return daysSince(plant.lastWatered, today) >= plant.everyDays;
}

export function plantStatus(plant: Plant, today: Date): PlantStatus {
  const since = daysSince(plant.lastWatered, today);
  if (since <= 0) return { kind: "done" };
  const overdue = since - plant.everyDays;
  if (overdue > 0) return { kind: "late", days: overdue };
  if (overdue === 0) return { kind: "due" };
  return { kind: "upcoming", days: -overdue };
}

function plural(forms: StatusCopy["late"], n: number): string {
  return (n === 1 ? forms.one : forms.other).replace("{n}", String(n));
}

/** "Thirsty · 1 day late", "Due today", "Next in 10 days", "Watered just now". */
export function statusText(status: PlantStatus, copy: StatusCopy): string {
  switch (status.kind) {
    case "late":
      return plural(copy.late, status.days);
    case "due":
      return copy.due;
    case "upcoming":
      return plural(copy.upcoming, status.days);
    case "done":
      return copy.done;
  }
}

/** Lower comes first: the most overdue plant is always on top, watered ones sink. */
function sortKey(status: PlantStatus): [number, number] {
  switch (status.kind) {
    case "late":
      return [0, -status.days];
    case "due":
      return [1, 0];
    case "upcoming":
      return [2, status.days];
    case "done":
      return [3, 0];
  }
}

/** Thirsty first (latest on top), then due, then upcoming (soonest first), then done. */
export function sortForToday<T extends Plant>(plants: readonly T[], today: Date): T[] {
  const keyed = plants.map((plant) => ({ plant, key: sortKey(plantStatus(plant, today)) }));
  keyed.sort(
    (a, b) =>
      a.key[0] - b.key[0] || a.key[1] - b.key[1] || a.plant.name.localeCompare(b.plant.name),
  );
  return keyed.map(({ plant }) => plant);
}

/** Today's jobs: plants that are thirsty plus plants already watered today. */
export function todayProgress(
  plants: readonly Plant[],
  today: Date,
): { done: number; total: number } {
  let done = 0;
  let thirsty = 0;
  for (const plant of plants) {
    const { kind } = plantStatus(plant, today);
    if (kind === "done") done += 1;
    else if (kind === "late" || kind === "due") thirsty += 1;
  }
  return { done, total: done + thirsty };
}

/** A rough soil moisture estimate: 100% just after watering, 0% on the due day and after. */
export function moisture(plant: Plant, today: Date): number {
  const since = Math.max(0, daysSince(plant.lastWatered, today));
  return Math.max(0, Math.round(100 * (1 - since / plant.everyDays)));
}

export function water<T extends Plant>(plant: T, today: Date): T {
  return { ...plant, lastWatered: toIsoDate(today) };
}
