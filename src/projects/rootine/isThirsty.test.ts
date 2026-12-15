import { describe, expect, it } from "vitest";
import {
  daysAgo,
  daysSince,
  isThirsty,
  moisture,
  plantStatus,
  sortForToday,
  statusText,
  todayProgress,
  toIsoDate,
  water,
  type Plant,
  type StatusCopy,
} from "./isThirsty";

const today = new Date(2026, 11, 15, 9, 41); // 15 Dec 2026, 09:41 local

function plant(name: string, everyDays: number, wateredDaysAgo: number): Plant {
  return { id: name, name, everyDays, lastWatered: daysAgo(today, wateredDaysAgo) };
}

const copy: StatusCopy = {
  late: { one: "Thirsty · {n} day late", other: "Thirsty · {n} days late" },
  due: "Due today",
  upcoming: { one: "Next in {n} day", other: "Next in {n} days" },
  done: "Watered just now",
};

describe("dates", () => {
  it("uses the local calendar day, whatever the time", () => {
    expect(toIsoDate(today)).toBe("2026-12-15");
    expect(daysSince("2026-12-15", new Date(2026, 11, 15, 23, 59))).toBe(0);
  });

  it("counts across month and year ends", () => {
    expect(daysSince("2026-11-28", today)).toBe(17);
    expect(daysSince("2026-12-30", new Date(2027, 0, 2))).toBe(3);
  });
});

describe("isThirsty", () => {
  it("is thirsty when late", () => {
    expect(isThirsty(plant("Fern", 3, 4), today)).toBe(true);
  });

  it("is thirsty on the due day", () => {
    expect(isThirsty(plant("Pothos", 5, 5), today)).toBe(true);
  });

  it("is not thirsty before the due day", () => {
    expect(isThirsty(plant("Snake plant", 14, 4), today)).toBe(false);
  });

  it("is not thirsty just after watering", () => {
    expect(isThirsty(water(plant("Fern", 3, 9), today), today)).toBe(false);
  });

  it("treats an every-day plant watered yesterday as due", () => {
    expect(isThirsty(plant("Basil", 1, 1), today)).toBe(true);
  });
});

describe("plantStatus + statusText", () => {
  it.each([
    [plant("Fern", 3, 4), "Thirsty · 1 day late"],
    [plant("Fern", 3, 6), "Thirsty · 3 days late"],
    [plant("Monstera", 7, 7), "Due today"],
    [plant("Cactus", 14, 13), "Next in 1 day"],
    [plant("Snake plant", 14, 4), "Next in 10 days"],
    [plant("Pothos", 5, 0), "Watered just now"],
  ])("%o reads %s", (p, text) => {
    expect(statusText(plantStatus(p, today), copy)).toBe(text);
  });
});

describe("sortForToday", () => {
  it("puts the latest first, then due, upcoming soonest-first, watered last", () => {
    const plants = [
      plant("Snake plant", 14, 4),
      plant("Watered", 5, 0),
      plant("Monstera", 7, 7),
      plant("Slightly late", 3, 4),
      plant("Very late", 3, 8),
      plant("Soon", 7, 6),
    ];
    expect(sortForToday(plants, today).map((p) => p.name)).toEqual([
      "Very late",
      "Slightly late",
      "Monstera",
      "Soon",
      "Snake plant",
      "Watered",
    ]);
  });

  it("breaks ties by name and does not change the input", () => {
    const plants = [plant("Pothos", 5, 5), plant("Monstera", 7, 7)];
    expect(sortForToday(plants, today).map((p) => p.name)).toEqual(["Monstera", "Pothos"]);
    expect(plants[0].name).toBe("Pothos");
  });
});

describe("todayProgress", () => {
  it("counts thirsty and watered-today plants as today's jobs", () => {
    const plants = [plant("A", 3, 4), plant("B", 7, 7), plant("C", 14, 4)];
    expect(todayProgress(plants, today)).toEqual({ done: 0, total: 2 });
    const afterOne = [water(plants[0], today), plants[1], plants[2]];
    expect(todayProgress(afterOne, today)).toEqual({ done: 1, total: 2 });
  });
});

describe("moisture", () => {
  it("is 100% after watering, falls to 0% on the due day and stays there", () => {
    expect(moisture(plant("A", 4, 0), today)).toBe(100);
    expect(moisture(plant("A", 4, 1), today)).toBe(75);
    expect(moisture(plant("A", 4, 4), today)).toBe(0);
    expect(moisture(plant("A", 4, 9), today)).toBe(0);
  });
});
