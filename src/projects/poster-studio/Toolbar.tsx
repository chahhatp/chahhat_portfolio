import { Download, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "@/content";

const copy = content.posterStudio.tool;

interface ToolbarProps {
  fileName: string;
  canUndo: boolean;
  exporting: boolean;
  onUndo: () => void;
  onExport: () => void;
}

/** App bar: name, the file the poster exports as, Undo and Export PNG. */
export function Toolbar({ fileName, canUndo, exporting, onUndo, onExport }: ToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-foreground px-4 py-2">
      <span aria-hidden="true" className="size-4 rounded-sm bg-primary" />
      <p className="font-heading font-bold">{copy.appName}</p>
      <p className="min-w-0 truncate font-code text-sm text-muted-foreground">{fileName}</p>
      <div className="ml-auto flex gap-2">
        <Button variant="outline" className="min-h-11" onClick={onUndo} disabled={!canUndo}>
          <Undo2 aria-hidden="true" />
          {copy.undo}
        </Button>
        <Button className="min-h-11" onClick={onExport} disabled={exporting}>
          <Download aria-hidden="true" />
          {copy.exportPng}
        </Button>
      </div>
    </div>
  );
}
