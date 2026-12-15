import { Button } from "@/components/ui/button";
import { content } from "@/content";
import { cn } from "@/lib/utils";

const copy = content.rootine.app.tabs;

export type Tab = "today" | "add";

interface TabBarProps {
  active: Tab;
  onSelect: (tab: Tab) => void;
}

/** The glass tab bar: Today and + Add plant. */
export function TabBar({ active, onSelect }: TabBarProps) {
  const tabs = [
    ["today", copy.today],
    ["add", copy.add],
  ] as const;
  return (
    <nav
      aria-label={copy.label}
      className="relative px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <ul className="glass-light grid grid-cols-2 gap-1 rounded-full p-1">
        {tabs.map(([tab, label]) => (
          <li key={tab}>
            <Button
              variant="ghost"
              aria-current={active === tab ? "page" : undefined}
              onClick={() => onSelect(tab)}
              className={cn(
                "min-h-11 w-full rounded-full font-semibold hover:bg-bark/10 hover:text-foreground",
                active === tab &&
                  "bg-leaf text-primary-foreground hover:bg-leaf hover:text-primary-foreground",
              )}
            >
              {label}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
