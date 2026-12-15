import { useRef, useState } from "react";
import { toast } from "sonner";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { water } from "../isThirsty";
import { AddPlant } from "./AddPlant";
import { PhoneScreenArt } from "./PhoneScreenArt";
import { PlantDetail } from "./PlantDetail";
import { demoGarden, newPlant, type Interval, type RootinePlant } from "./plants";
import { TabBar } from "./TabBar";
import { TodayList } from "./TodayList";

const copy = content.rootine.app;

type View = { name: "today" } | { name: "detail"; id: string } | { name: "add" };

/**
 * The working Rootine prototype. A phone frame on desktop; on phones the frame
 * goes and the app fills the screen, because it already is a phone (spec §2c).
 */
export function RootineApp() {
  const [today] = useState(() => new Date());
  const [plants, setPlants] = useState<RootinePlant[]>(() => demoGarden(today));
  const [view, setView] = useState<View>({ name: "today" });
  const [navigated, setNavigated] = useState(false);
  const nextId = useRef(0);

  function go(next: View) {
    setView(next);
    setNavigated(true);
  }

  function waterPlant(id: string) {
    const plant = plants.find((p) => p.id === id);
    if (!plant) return;
    setPlants((all) => all.map((p) => (p.id === id ? water(p, today) : p)));
    toast.success(fill(copy.toasts.watered, { name: plant.name }));
  }

  function addPlant(name: string, everyDays: Interval) {
    const plant = newPlant(`new-${nextId.current++}`, name, everyDays, today);
    setPlants((all) => [...all, plant]);
    toast.success(fill(copy.toasts.added, { name: plant.name }));
    go({ name: "today" });
  }

  const detail = view.name === "detail" ? plants.find((p) => p.id === view.id) : undefined;

  return (
    <section
      aria-label={copy.label}
      className="relative -mx-4 flex h-[calc(100svh-3.75rem)] min-h-[560px] flex-col overflow-hidden bg-leaf sm:-mx-6 md:mx-0 md:h-[680px] md:w-[340px] md:shrink-0 md:rounded-[44px] md:border-[10px] md:border-bark md:shadow-2xl md:shadow-black/40"
    >
      <PhoneScreenArt />
      <div
        aria-hidden="true"
        className="relative hidden justify-between px-6 pt-3 text-xs font-semibold md:flex"
      >
        <span>{copy.clock}</span>
        <span>{content.projects.find((p) => p.slug === "plant-app")?.appName}</span>
      </div>
      <div className="relative flex-1 overflow-y-auto px-4 pt-4 pb-2">
        {detail ? (
          <PlantDetail
            plant={detail}
            today={today}
            onBack={() => go({ name: "today" })}
            onWater={() => waterPlant(detail.id)}
          />
        ) : view.name === "add" ? (
          <AddPlant focusHeading={navigated} onAdd={addPlant} />
        ) : (
          <TodayList
            plants={plants}
            today={today}
            focusHeading={navigated}
            onOpen={(id) => go({ name: "detail", id })}
            onWater={waterPlant}
          />
        )}
      </div>
      <TabBar
        active={view.name === "add" ? "add" : "today"}
        onSelect={(tab) => go({ name: tab })}
      />
    </section>
  );
}
