import { useId } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { content } from "@/content";
import { PALETTE_IDS, PALETTES } from "./palettes";
import { PATTERN_IDS } from "./patterns";
import type { PosterSettings } from "./patterns/types";
import { DENSITY_MAX, DENSITY_MIN } from "./posterFile";
import { SeedField } from "./SeedField";
import { TitleField } from "./TitleField";

const copy = content.posterStudio.tool;

export interface ControlPanelProps {
  settings: PosterSettings;
  showGuides: boolean;
  /** Shows a change without an undo step (slider drag, typing). */
  onPreview: (patch: Partial<PosterSettings>) => void;
  /** Turns previewed changes into one undo step. */
  onCommit: () => void;
  /** A change that is its own undo step. */
  onChange: (patch: Partial<PosterSettings>) => void;
  onShuffle: () => void;
  onGuidesChange: (show: boolean) => void;
}

/** The five controls (pattern, palette, density, seed, title) plus the guides switch. */
export function ControlPanel(props: ControlPanelProps) {
  const { settings, showGuides, onPreview, onCommit, onChange, onShuffle, onGuidesChange } = props;
  const ids = { pattern: useId(), palette: useId(), density: useId(), guides: useId() };

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <p id={ids.pattern} className="text-sm font-medium">
          {copy.pattern}
        </p>
        <ToggleGroup
          type="single"
          variant="segmented"
          aria-labelledby={ids.pattern}
          value={settings.pattern}
          onValueChange={(value) => {
            const pattern = PATTERN_IDS.find((id) => id === value);
            if (pattern) onChange({ pattern });
          }}
          className="w-full"
        >
          {PATTERN_IDS.map((id) => (
            <ToggleGroupItem key={id} value={id} className="min-h-11 flex-1">
              {copy.patterns[id]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="space-y-2">
        <p id={ids.palette} className="text-sm font-medium">
          {copy.palette}
        </p>
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={2}
          aria-labelledby={ids.palette}
          value={settings.palette}
          onValueChange={(value) => {
            const palette = PALETTE_IDS.find((id) => id === value);
            if (palette) onChange({ palette });
          }}
          className="grid w-full grid-cols-2"
        >
          {PALETTE_IDS.map((id) => (
            <ToggleGroupItem
              key={id}
              value={id}
              className="h-auto flex-col items-stretch gap-1.5 bg-card p-2 data-[state=on]:bg-card data-[state=on]:ring-2 data-[state=on]:ring-primary"
            >
              <span aria-hidden="true" className="flex h-3 overflow-hidden rounded-sm">
                {[PALETTES[id].background, ...PALETTES[id].colors].map((color) => (
                  <span key={color} className="flex-1" style={{ backgroundColor: color }} />
                ))}
              </span>
              <span className="text-left text-xs">{copy.palettes[id]}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm font-medium">
          <span id={ids.density}>{copy.density}</span>
          <span aria-hidden="true" className="font-code">
            {settings.density}
          </span>
        </div>
        <Slider
          min={DENSITY_MIN}
          max={DENSITY_MAX}
          step={1}
          value={[settings.density]}
          aria-labelledby={ids.density}
          thumbLabel={copy.density}
          onValueChange={([density]) => onPreview({ density })}
          onValueCommit={onCommit}
          className="min-h-11"
        />
      </div>

      <SeedField seed={settings.seed} onSeed={(seed) => onChange({ seed })} onShuffle={onShuffle} />
      <TitleField
        title={settings.title}
        onPreview={(title) => onPreview({ title })}
        onCommit={onCommit}
      />

      <div className="flex min-h-11 items-center gap-3">
        <Switch id={ids.guides} checked={showGuides} onCheckedChange={onGuidesChange} />
        <Label htmlFor={ids.guides}>{copy.guides}</Label>
      </div>
    </div>
  );
}
