/** Redrawn operational views: status table, schedule switch and their history panels. */
import type { HistoryEntry, ScheduleVisual, StatusVisual } from "../officeTypes";
import { MOCK_BUTTON } from "./mockStyles";

function HistoryPanel({ title, entries }: { title: string; entries: readonly HistoryEntry[] }) {
  return (
    <div className="w-56 border-4 border-foreground bg-card p-3">
      <span className="font-heading">{title}</span>
      <ol className="mt-2 space-y-2">
        {entries.map((entry) => (
          <li
            key={`${entry.when}-${entry.what}`}
            className="border-l-4 border-primary pl-2 text-xs"
          >
            <span className="block font-bold">{entry.what}</span>
            <span>
              {entry.who} · {entry.when}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function StatusMock({ visual }: { visual: StatusVisual }) {
  return (
    <div className="flex flex-wrap items-start gap-3">
      <div className="w-full max-w-[22rem] border-4 border-foreground bg-card">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] border-b-4 border-foreground font-heading text-sm">
          {visual.columns.map((column) => (
            <span key={column} className="px-2 py-1">
              {column}
            </span>
          ))}
        </div>
        {visual.rows.map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-[1.4fr_1fr_1fr] border-b-2 border-foreground/30 text-xs last:border-b-0"
          >
            {row.map((cell, i) => (
              <span key={`${row[0]}-${i}`} className="px-2 py-1.5">
                {cell}
              </span>
            ))}
          </div>
        ))}
        <div className="flex gap-2 border-t-4 border-foreground p-2">
          {visual.actions.map((action) => (
            <span key={action} className={MOCK_BUTTON}>
              {action}
            </span>
          ))}
        </div>
      </div>
      <HistoryPanel title={visual.historyTitle} entries={visual.history} />
    </div>
  );
}

export function ScheduleMock({ visual }: { visual: ScheduleVisual }) {
  return (
    <div className="flex flex-wrap items-start gap-3">
      <div className="w-60 space-y-2 border-4 border-foreground bg-card p-3">
        <div className="flex items-center justify-between">
          <span className="font-heading">{visual.toggleLabel}</span>
          {/* A drawn switch in its "on" position. */}
          <span className="flex h-5 w-9 items-center justify-end border-2 border-foreground bg-primary p-0.5">
            <span className="size-3 bg-foreground" />
          </span>
        </div>
        <p className="text-xs">
          {visual.state} · {visual.summary}
        </p>
      </div>
      <HistoryPanel title={visual.historyTitle} entries={visual.history} />
    </div>
  );
}
