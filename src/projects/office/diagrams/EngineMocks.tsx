/** Scheduling and engine visuals: cron before/after, sample config, monitoring panels. */
import { cn } from "@/lib/utils";
import type { BeforeAfterVisual, CodeVisual, DashboardVisual } from "../officeTypes";

export function BeforeAfterMock({ visual }: { visual: BeforeAfterVisual }) {
  const { before, after } = visual;
  return (
    <div className="grid w-full max-w-[34rem] gap-3 sm:grid-cols-2">
      <div className="space-y-2 border-4 border-foreground bg-card p-3">
        <span className="font-heading">{before.label}</span>
        <code className="block border-2 border-foreground bg-foreground px-2 py-3 text-center text-lg text-background">
          {before.code}
        </code>
        <p className="text-xs">{before.note}</p>
      </div>
      <div className="space-y-2 border-4 border-foreground bg-card p-3">
        <span className="font-heading">{after.label}</span>
        <ul className="space-y-1 text-xs">
          {after.options.map((option, i) => (
            <li
              key={option}
              className={cn(
                "border-2 border-foreground px-2 py-1",
                i === after.selected ? "bg-primary text-primary-foreground" : "bg-background",
              )}
            >
              {option}
            </li>
          ))}
        </ul>
        <p className="text-xs">{after.note}</p>
      </div>
    </div>
  );
}

export function CodeSample({ visual }: { visual: CodeVisual }) {
  return (
    <div className="w-[34rem] border-4 border-foreground">
      <p className="border-b-4 border-foreground bg-card px-3 py-1 font-heading text-sm">
        {visual.fileName}
      </p>
      <pre className="bg-foreground p-3 text-xs leading-relaxed text-background">
        <code>{visual.code}</code>
      </pre>
    </div>
  );
}

const BAR = { width: 14, gap: 6, height: 60 } as const;

/** Small pixel bar charts of sample values. */
export function DashboardMock({ visual }: { visual: DashboardVisual }) {
  return (
    <div className="flex flex-wrap gap-3">
      {visual.panels.map((panel) => {
        const max = Math.max(1, ...panel.values);
        const width = panel.values.length * (BAR.width + BAR.gap) - BAR.gap;
        return (
          <div key={panel.title} className="border-4 border-foreground bg-card p-3">
            <span className="font-heading text-sm">{panel.title}</span>
            <svg
              viewBox={`0 0 ${width} ${BAR.height}`}
              width={width}
              height={BAR.height}
              className="mt-2 block [shape-rendering:crispEdges]"
              aria-hidden="true"
            >
              <rect x="0" y={BAR.height - 2} width={width} height="2" fill="var(--foreground)" />
              {panel.values.map((value, i) => {
                const h = Math.max(2, Math.round((value / max) * (BAR.height - 4)));
                return (
                  <rect
                    key={i}
                    x={i * (BAR.width + BAR.gap)}
                    y={BAR.height - 2 - h}
                    width={BAR.width}
                    height={h}
                    fill="var(--primary)"
                  />
                );
              })}
            </svg>
            <span className="text-xs">{panel.unit}</span>
          </div>
        );
      })}
    </div>
  );
}
