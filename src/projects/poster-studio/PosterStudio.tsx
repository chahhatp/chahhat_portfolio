import { useReducer, useRef, useState } from "react";
import { toast } from "sonner";
import { content } from "@/content";
import { ControlPanel, type ControlPanelProps } from "./ControlPanel";
import { exportPng } from "./exportPng";
import { canUndo, commit, createHistory, preview, push, undo, type History } from "./history";
import { MobileBar } from "./MobileBar";
import { PALETTES } from "./palettes";
import type { PosterSettings } from "./patterns/types";
import { PosterCanvas } from "./PosterCanvas";
import { caption, DEFAULT_SETTINGS, fileName, nextSeed } from "./posterFile";
import { Toolbar } from "./Toolbar";
import { useInView } from "./useInView";

const copy = content.posterStudio.tool;

type Action =
  { type: "preview" | "push"; patch: Partial<PosterSettings> } | { type: "commit" | "undo" };

function reducer(history: History<PosterSettings>, action: Action): History<PosterSettings> {
  switch (action.type) {
    case "preview":
      return preview(history, { ...history.present, ...action.patch });
    case "push":
      return push(history, { ...history.present, ...action.patch });
    case "commit":
      return commit(history);
    case "undo":
      return undo(history);
  }
}

/** The working tool: toolbar, controls and live poster, with undo and PNG export. */
export function PosterStudio() {
  const [history, dispatch] = useReducer(reducer, DEFAULT_SETTINGS, createHistory);
  const [showGuides, setShowGuides] = useState(false);
  const [exporting, setExporting] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const frameRef = useRef<HTMLElement>(null);
  const frameInView = useInView(frameRef);
  const settings = history.present;
  const file = fileName(settings.seed);

  async function handleExport() {
    const svg = svgRef.current;
    if (!svg) return;
    setExporting(true);
    try {
      const text = caption(
        settings.seed,
        copy.patterns[settings.pattern],
        copy.palettes[settings.palette],
      );
      await exportPng(
        svg,
        { title: settings.title, caption: text, color: PALETTES[settings.palette].text },
        file,
      );
      toast.success(`${copy.exported} ${file}`);
    } catch {
      toast.error(copy.exportFailed);
    } finally {
      setExporting(false);
    }
  }

  const panel: ControlPanelProps = {
    settings,
    showGuides,
    onPreview: (patch) => dispatch({ type: "preview", patch }),
    onCommit: () => dispatch({ type: "commit" }),
    onChange: (patch) => dispatch({ type: "push", patch }),
    onShuffle: () =>
      dispatch({ type: "push", patch: { seed: nextSeed(settings.seed, Math.random) } }),
    onGuidesChange: setShowGuides,
  };
  const onUndo = () => dispatch({ type: "undo" });

  return (
    <section
      ref={frameRef}
      aria-label={copy.label}
      className="overflow-clip rounded-lg border border-foreground bg-card shadow-[8px_8px_0_var(--foreground)]"
    >
      <Toolbar
        fileName={file}
        canUndo={canUndo(history)}
        exporting={exporting}
        onUndo={onUndo}
        onExport={handleExport}
      />
      <div className="md:grid md:grid-cols-[minmax(280px,340px)_1fr]">
        <div className="hidden border-r border-foreground p-5 md:block">
          <ControlPanel {...panel} />
        </div>
        <div className="flex items-center justify-center bg-muted p-3 sm:p-8 md:p-10">
          <div className="w-full shadow-lg md:max-w-[400px]">
            <PosterCanvas ref={svgRef} settings={settings} showGuides={showGuides} />
          </div>
        </div>
      </div>
      {frameInView && <MobileBar panel={panel} canUndo={canUndo(history)} onUndo={onUndo} />}
    </section>
  );
}
