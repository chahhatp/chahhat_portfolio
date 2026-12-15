/**
 * Shapes of the office (MasterControl) case studies in content.ts. Every
 * visual is recreated with made-up names and sample data (spec §2 item 5):
 * no real screens, customers or internal names beyond the résumé.
 */

export interface FlowNode {
  readonly label: string;
  readonly note?: string;
  /** Things inside the step, e.g. the sources a Fargate task reads. */
  readonly items?: readonly string[];
}

export interface HistoryEntry {
  readonly who: string;
  readonly what: string;
  readonly when: string;
}

interface VisualBase {
  readonly caption: string;
}

export interface FlowVisual extends VisualBase {
  readonly kind: "flow";
  readonly nodes: readonly FlowNode[];
}

export interface MarketplaceVisual extends VisualBase {
  readonly kind: "marketplace";
  readonly search: string;
  readonly installLabel: string;
  readonly items: readonly { name: string; category: string; blurb: string }[];
}

export interface SetupVisual extends VisualBase {
  readonly kind: "setup";
  readonly steps: readonly {
    title: string;
    fields: readonly { label: string; value: string; secret?: boolean }[];
  }[];
  readonly secretNote: string;
}

export interface StatusVisual extends VisualBase {
  readonly kind: "status";
  readonly columns: readonly string[];
  readonly rows: readonly (readonly string[])[];
  readonly actions: readonly string[];
  readonly historyTitle: string;
  readonly history: readonly HistoryEntry[];
}

export interface BeforeAfterVisual extends VisualBase {
  readonly kind: "beforeAfter";
  readonly before: { label: string; code: string; note: string };
  readonly after: { label: string; options: readonly string[]; selected: number; note: string };
}

export interface ScheduleVisual extends VisualBase {
  readonly kind: "schedule";
  readonly toggleLabel: string;
  readonly state: string;
  readonly summary: string;
  readonly historyTitle: string;
  readonly history: readonly HistoryEntry[];
}

export interface CodeVisual extends VisualBase {
  readonly kind: "code";
  readonly fileName: string;
  readonly code: string;
}

export interface DashboardVisual extends VisualBase {
  readonly kind: "dashboard";
  readonly panels: readonly { title: string; values: readonly number[]; unit: string }[];
}

export type OfficeVisual =
  | FlowVisual
  | MarketplaceVisual
  | SetupVisual
  | StatusVisual
  | BeforeAfterVisual
  | ScheduleVisual
  | CodeVisual
  | DashboardVisual;

export interface WorkProject {
  readonly slug: string;
  readonly route: string;
  readonly group: "work";
  readonly title: string;
  readonly cover: string;
  readonly coverAlt: string;
  readonly meta: string;
  readonly result: string;
  readonly role: string;
  readonly timeline: string;
  readonly team: string;
  readonly tools: readonly string[];
  readonly problem: string;
  readonly whatIDid: readonly string[];
  readonly visuals: readonly OfficeVisual[];
  readonly outcome: string;
  readonly learned: readonly string[];
}
