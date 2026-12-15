import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { content } from "@/content";
import { PlantRow } from "../app/PlantRow";
import { demoGarden } from "../app/plants";
import { plantStatus, statusText, water } from "../isThirsty";
import { SectionHeading } from "./SectionHeading";
import { GLASS_CARD } from "./styles";

const copy = content.rootine.states;
const app = content.rootine.app;

// Pressed and focus can't be held still, so these classes pin them for the demo.
const PRESSED = "translate-y-px bg-moss";
const FOCUS = "ring-[3px] ring-linen ring-offset-2 ring-offset-leaf";

/** The demo garden with Pothos just watered: late, due, done and upcoming, one each. */
function demoRows(today: Date) {
  return demoGarden(today).map((plant, i) => {
    const shown = i === 2 ? water(plant, today) : plant;
    const status = plantStatus(shown, today);
    return { plant: shown, kind: status.kind, label: statusText(status, app.status) };
  });
}

/**
 * Pictures of the real components in each state. `inert` keeps them out of the tab
 * order and away from screen readers, so nobody tries to water a picture.
 */
export function StatesSection() {
  const today = new Date();
  const buttons = [
    [copy.button.default, ""],
    [copy.button.pressed, PRESSED],
    [copy.button.focus, FOCUS],
  ] as const;

  return (
    <section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <div className="grid gap-5 md:grid-cols-[1.2fr_1fr]">
        <figure className="rounded-[var(--radius)] bg-leaf p-4">
          <ul inert className="space-y-2">
            {demoRows(today).map(({ plant, kind, label }) => (
              <li key={plant.id}>
                <PlantRow name={plant.name} status={kind} statusLabel={label} />
              </li>
            ))}
          </ul>
          <figcaption className="sr-only">{copy.rowsLabel}</figcaption>
        </figure>

        <div className="grid grid-cols-2 gap-4">
          {buttons.map(([label, pinned]) => (
            <figure key={label} className={GLASS_CARD}>
              <div inert>
                <Button className={`min-h-11 rounded-full px-4 ${pinned}`}>{app.water}</Button>
              </div>
              <figcaption className="mt-3 text-sm">{label}</figcaption>
            </figure>
          ))}
          <figure className={GLASS_CARD}>
            <div inert>
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {app.done}
              </Badge>
            </div>
            <figcaption className="mt-3 text-sm">{copy.button.completed}</figcaption>
          </figure>

          <figure className="glass-light col-span-2 rounded-[var(--radius)] p-5">
            <div inert className="space-y-2">
              <Label htmlFor="rootine-demo-name">{app.add.nameLabel}</Label>
              <Input
                id="rootine-demo-name"
                aria-invalid
                placeholder={app.add.namePlaceholder}
                className="min-h-11 rounded-xl bg-linen"
              />
              <p className="text-xs font-semibold text-destructive">{app.add.nameError}</p>
            </div>
            <figcaption className="sr-only">{copy.fieldLabel}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
