import { Shuffle, SlidersHorizontal, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { content } from "@/content";
import { ControlPanel, type ControlPanelProps } from "./ControlPanel";

const copy = content.posterStudio.tool;

interface MobileBarProps {
  panel: ControlPanelProps;
  canUndo: boolean;
  onUndo: () => void;
}

/**
 * Phones (spec §2c): a sticky bottom bar with Controls, Shuffle and Undo.
 * Controls opens the panel in a bottom Sheet, so the poster keeps the full width.
 */
export function MobileBar({ panel, canUndo, onUndo }: MobileBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-foreground bg-card px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="min-h-11 flex-1">
              <SlidersHorizontal aria-hidden="true" />
              {copy.controls}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="theme-studio max-h-[85svh] overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-heading">{copy.controlsTitle}</SheetTitle>
              <SheetDescription>{copy.controlsDescription}</SheetDescription>
            </SheetHeader>
            <div className="px-4 pb-6">
              <ControlPanel {...panel} />
            </div>
          </SheetContent>
        </Sheet>
        <Button variant="highlight" className="min-h-11 flex-1" onClick={panel.onShuffle}>
          <Shuffle aria-hidden="true" />
          {copy.shuffle}
        </Button>
        <Button variant="outline" className="min-h-11 flex-1" onClick={onUndo} disabled={!canUndo}>
          <Undo2 aria-hidden="true" />
          {copy.undo}
        </Button>
      </div>
    </div>
  );
}
