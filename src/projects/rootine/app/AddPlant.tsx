import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { INTERVALS, type Interval } from "./plants";
import { useFocusOnMount } from "./useFocusOnMount";

const copy = content.rootine.app.add;

interface AddPlantProps {
  focusHeading: boolean;
  onAdd: (name: string, everyDays: Interval) => void;
}

function toInterval(value: string): Interval | undefined {
  return INTERVALS.find((n) => String(n) === value);
}

/** Name (required, inline error) and how often to water. */
export function AddPlant({ focusHeading, onAdd }: AddPlantProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useFocusOnMount(headingRef, focusHeading);
  const [name, setName] = useState("");
  const [everyDays, setEveryDays] = useState<Interval>(7);
  const [showError, setShowError] = useState(false);
  const nameId = useId();
  const errorId = useId();
  const intervalId = useId();
  const hintId = useId();
  const invalid = showError && name.trim() === "";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim() === "") {
      setShowError(true);
      inputRef.current?.focus();
      return;
    }
    onAdd(name, everyDays);
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-heading text-4xl leading-none outline-none"
      >
        {copy.title}
      </h2>

      <div className="glass-light space-y-4 rounded-2xl p-4">
        <div className="space-y-2">
          <Label htmlFor={nameId}>{copy.nameLabel}</Label>
          <Input
            ref={inputRef}
            id={nameId}
            value={name}
            required
            autoComplete="off"
            placeholder={copy.namePlaceholder}
            aria-invalid={invalid}
            aria-describedby={invalid ? errorId : undefined}
            onChange={(event) => setName(event.target.value)}
            className="min-h-11 rounded-xl bg-linen"
          />
          {invalid && (
            <p id={errorId} className="text-xs font-semibold text-destructive">
              {copy.nameError}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <p id={intervalId} className="text-sm font-medium">
            {copy.interval}
          </p>
          <ToggleGroup
            type="single"
            variant="outline"
            spacing={2}
            value={String(everyDays)}
            onValueChange={(value) => {
              const next = toInterval(value);
              if (next) setEveryDays(next);
            }}
            aria-labelledby={intervalId}
            aria-describedby={hintId}
            className="grid w-full grid-cols-4"
          >
            {INTERVALS.map((n) => (
              <ToggleGroupItem
                key={n}
                value={String(n)}
                className="min-h-11 rounded-xl bg-linen data-[state=on]:bg-leaf data-[state=on]:text-primary-foreground"
              >
                {fill(content.rootine.app.detail.days, { n })}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <p id={hintId} className="text-xs text-muted-foreground">
            {copy.intervalHint}
          </p>
        </div>
      </div>

      {/* Sage, not leaf: a leaf button would vanish on the leaf-green screen. */}
      <Button type="submit" variant="secondary" className="min-h-11 w-full rounded-full">
        {copy.submit}
      </Button>
    </form>
  );
}
