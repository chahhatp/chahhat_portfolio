import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { fill } from "@/lib/fill";
import { cn } from "@/lib/utils";
import type { PlantStatus } from "../isThirsty";
import { PotIcon } from "./PotIcon";

const copy = content.rootine.app;

interface PlantRowProps {
  name: string;
  status: PlantStatus["kind"];
  statusLabel: string;
  /** Opens the plant's page. Without it the row is a static picture (state demos). */
  onOpen?: () => void;
  onWater?: () => void;
  /** Pins a state on the Water button for the state demos. */
  waterClassName?: string;
}

/**
 * One plant on the Today list. Only thirsty plants (late or due) get a Water button;
 * watered ones get a quiet Done chip; upcoming ones get nothing ("one button per row").
 */
export function PlantRow({
  name,
  status,
  statusLabel,
  onOpen,
  onWater,
  waterClassName,
}: PlantRowProps) {
  const thirsty = status === "late" || status === "due";
  const label = (
    <>
      <PotIcon />
      <span className="min-w-0">
        <span className="block truncate font-semibold">{name}</span>
        <span className="block text-xs text-muted-foreground">{statusLabel}</span>
      </span>
    </>
  );

  return (
    <div className="glass-light flex min-h-16 items-center gap-2 rounded-2xl p-2 pr-3">
      {onOpen ? (
        <button
          type="button"
          onClick={onOpen}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl p-1 text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60"
        >
          {label}
        </button>
      ) : (
        <div className="flex min-h-11 min-w-0 flex-1 items-center gap-3 p-1">{label}</div>
      )}
      {thirsty && (
        <Button
          onClick={onWater}
          aria-label={fill(copy.waterLabel, { name })}
          className={cn(
            "min-h-11 rounded-full px-4 active:translate-y-px active:bg-moss",
            waterClassName,
          )}
        >
          {copy.water}
        </Button>
      )}
      {status === "done" && (
        <Badge variant="secondary" className="rounded-full px-3 py-1">
          {copy.done}
        </Badge>
      )}
    </div>
  );
}
