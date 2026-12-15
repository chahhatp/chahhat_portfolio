import { Shuffle } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { content } from "@/content";
import { formatSeed, parseSeed } from "./posterFile";

const copy = content.posterStudio.tool;

interface SeedFieldProps {
  seed: number;
  onSeed: (seed: number) => void;
  onShuffle: () => void;
}

/** "No. 0042" seed input with Shuffle. Invalid text shows an inline error and is dropped on blur. */
export function SeedField({ seed, onSeed, onShuffle }: SeedFieldProps) {
  const inputId = useId();
  const errorId = useId();
  // What the user is typing; null shows the current seed.
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && parseSeed(draft) === null;

  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>{copy.seed}</Label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-code text-sm"
          >
            {copy.seedPrefix}
          </span>
          <Input
            id={inputId}
            inputMode="numeric"
            maxLength={4}
            value={draft ?? formatSeed(seed)}
            aria-invalid={invalid}
            aria-describedby={invalid ? errorId : undefined}
            className="min-h-11 bg-card pl-11 font-code"
            onChange={(event) => {
              setDraft(event.target.value);
              const next = parseSeed(event.target.value);
              if (next !== null && next !== seed) onSeed(next);
            }}
            onBlur={() => setDraft(null)}
          />
        </div>
        <Button variant="highlight" className="min-h-11" onClick={onShuffle}>
          <Shuffle aria-hidden="true" />
          {copy.shuffle}
        </Button>
      </div>
      {invalid && (
        <p id={errorId} className="text-sm text-destructive">
          {copy.seedError}
        </p>
      )}
    </div>
  );
}
