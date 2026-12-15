import { useId } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { content } from "@/content";

interface NormalCursorSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/**
 * Small pixel chip in the corner that swaps the pixel cursor for the system one.
 * It also adds a spacer at the end of the page, so the last links can scroll
 * clear of the chip instead of sitting under it.
 */
export function NormalCursorSwitch({ checked, onCheckedChange }: NormalCursorSwitchProps) {
  const id = useId();
  return (
    <>
      <div aria-hidden="true" className="h-20" />
      <div className="theme-pixel fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 border-4 border-foreground shadow-[4px_4px_0_var(--foreground)]">
        <Label htmlFor={id} className="min-h-11 gap-3 px-3 font-heading text-base">
          {content.cursor.normalCursor}
          <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
        </Label>
      </div>
    </>
  );
}
