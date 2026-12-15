import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { cn } from "@/lib/utils";
import { TITLE_LIMIT } from "../posterFile";

const copy = content.posterStudio.designSystem;

// Hover and focus can't be held still, so these classes pin them for the demo.
const HOVER = "bg-primary/90";
const FOCUS = "border-ring ring-[3px] ring-ring/50";

function StateLabel({ children }: { children: string }) {
  return <span className="mt-2 block text-center text-xs text-muted-foreground">{children}</span>;
}

/** The real Button in default, hover, focus and disabled. */
export function ButtonStates() {
  const { label, secondary, states } = copy.button;
  const demos = [
    { state: states.default, className: "" },
    { state: states.hover, className: HOVER },
    { state: states.focus, className: FOCUS },
  ];
  return (
    <div className="flex flex-wrap gap-3">
      {demos.map((demo) => (
        <div key={demo.state}>
          <Button className={demo.className}>{label}</Button>
          <StateLabel>{demo.state}</StateLabel>
        </div>
      ))}
      <div>
        <Button variant="outline" disabled>
          {secondary}
        </Button>
        <StateLabel>{states.disabled}</StateLabel>
      </div>
    </div>
  );
}

/** The segmented ToggleGroup: selected, rest and a pinned hover. */
export function SegmentedStates() {
  const [selected, rest, hover] = copy.segmented.items;
  return (
    <>
      <ToggleGroup type="single" variant="segmented" value={selected} className="w-full">
        <ToggleGroupItem value={selected} className="flex-1">
          {selected}
        </ToggleGroupItem>
        <ToggleGroupItem value={rest} className="flex-1">
          {rest}
        </ToggleGroupItem>
        <ToggleGroupItem value={hover} className="flex-1 bg-muted">
          {hover}
        </ToggleGroupItem>
      </ToggleGroup>
      <p className="mt-3 text-xs text-muted-foreground">{copy.segmented.note}</p>
    </>
  );
}

/** The title Input at rest, focused and at its 22-character limit. */
export function TextFieldStates() {
  const { title, value, limitValue, states } = copy.textField;
  // Read-only demos still need a name; the visible value carries the state too.
  const label = (state: string) => `${title}: ${state}`;
  return (
    <div className="space-y-3">
      <Input
        readOnly
        aria-label={label(states.default)}
        value={`${value} · ${states.default}`}
        className="bg-card"
      />
      <Input
        readOnly
        aria-label={label(states.focus)}
        value={`${value} · ${states.focus}`}
        className={cn("bg-card", FOCUS)}
      />
      <Input
        readOnly
        aria-invalid
        aria-label={label(states.limit)}
        value={`${limitValue.length}/${TITLE_LIMIT} · ${states.limit}`}
        className="bg-card text-destructive"
      />
    </div>
  );
}
