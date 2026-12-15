import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Sample } from "@/dev/Sample";
import { samples } from "@/dev/samples";

/** Input + Label (in its error state), Switch, ToggleGroup and Slider. */
export function FormSamples() {
  const fieldId = useId();
  const errorId = useId();
  const switchId = useId();
  const sliderLabelId = useId();
  const { field, toggle, slider } = samples;

  return (
    <>
      <Sample title={field.title}>
        <div className="flex flex-col gap-2">
          <Label htmlFor={fieldId}>{field.label}</Label>
          <Input
            id={fieldId}
            placeholder={field.placeholder}
            aria-invalid
            aria-describedby={errorId}
            className="min-h-11"
          />
          <p id={errorId} className="text-sm text-destructive">
            {field.error}
          </p>
        </div>
        <div className="flex min-h-11 items-center gap-3">
          <Switch id={switchId} />
          <Label htmlFor={switchId}>{samples.switchLabel}</Label>
        </div>
      </Sample>

      <Sample title={toggle.title}>
        <ToggleGroup
          type="single"
          variant="outline"
          defaultValue={toggle.options[1]}
          aria-label={toggle.label}
          className="flex-wrap"
        >
          {toggle.options.map((option) => (
            <ToggleGroupItem key={option} value={option} className="min-h-11 px-3">
              {option}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </Sample>

      <Sample title={slider.title}>
        <span id={sliderLabelId} className="text-sm">
          {slider.label}
        </span>
        <Slider defaultValue={[40]} max={100} step={1} aria-labelledby={sliderLabelId} />
      </Sample>
    </>
  );
}
