import type { FlowVisual } from "../officeTypes";

/** Pixel arrow between two steps. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 28 12"
      className="w-7 shrink-0 self-center [shape-rendering:crispEdges]"
      aria-hidden="true"
    >
      <rect x="0" y="5" width="22" height="2" fill="var(--foreground)" />
      <rect x="20" y="3" width="2" height="6" fill="var(--foreground)" />
      <rect x="22" y="4" width="2" height="4" fill="var(--foreground)" />
      <rect x="24" y="5" width="2" height="2" fill="var(--foreground)" />
    </svg>
  );
}

/** Left-to-right boxes and arrows: user flows and architecture diagrams. */
export function FlowDiagram({ visual }: { visual: FlowVisual }) {
  return (
    <ol className="flex items-stretch">
      {visual.nodes.map((node, i) => (
        <li key={node.label} className="flex items-stretch">
          {i > 0 && <Arrow />}
          <div className="flex w-32 flex-col border-4 border-foreground bg-card p-2 text-sm shadow-[3px_3px_0_var(--foreground)]">
            <span className="font-heading text-base leading-tight">{node.label}</span>
            {node.note && <span className="mt-1 text-xs leading-snug">{node.note}</span>}
            {node.items && (
              <ul className="mt-2 space-y-1">
                {node.items.map((item) => (
                  <li key={item} className="border-2 border-foreground bg-secondary px-1 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
