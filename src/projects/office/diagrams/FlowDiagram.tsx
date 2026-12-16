import type { FlowVisual } from "../officeTypes";

/** Pixel arrow between two steps. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 28 12"
      className="my-2 w-7 shrink-0 rotate-90 self-center [shape-rendering:crispEdges] md:my-0 md:rotate-0"
      aria-hidden="true"
    >
      <rect x="0" y="5" width="22" height="2" fill="var(--foreground)" />
      <rect x="20" y="3" width="2" height="6" fill="var(--foreground)" />
      <rect x="22" y="4" width="2" height="4" fill="var(--foreground)" />
      <rect x="24" y="5" width="2" height="2" fill="var(--foreground)" />
    </svg>
  );
}

/** Boxes and arrows for user flows and architecture: top to bottom on phones, left to right from md up. */
export function FlowDiagram({ visual }: { visual: FlowVisual }) {
  return (
    <ol className="flex flex-col items-stretch md:flex-row">
      {visual.nodes.map((node, i) => (
        <li
          key={node.label}
          className="flex flex-col items-stretch md:min-w-0 md:flex-1 md:flex-row"
        >
          {i > 0 && <Arrow />}
          <div className="flex w-full flex-col border-4 border-foreground bg-card p-2 md:w-auto md:min-w-0 md:flex-1 md:break-words text-sm shadow-[3px_3px_0_var(--foreground)]">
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
