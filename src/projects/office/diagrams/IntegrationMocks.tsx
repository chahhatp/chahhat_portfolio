/** Redrawn Integrations Platform screens: marketplace grid and the 2-step setup. */
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MarketplaceVisual, SetupVisual } from "../officeTypes";
import { MOCK_BUTTON, MOCK_FIELD } from "./mockStyles";

export function MarketplaceMock({ visual }: { visual: MarketplaceVisual }) {
  return (
    <div className="w-full max-w-[34rem] space-y-3">
      <div className={cn(MOCK_FIELD, "text-muted-foreground")}>{visual.search}</div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {visual.items.map((item) => (
          <li
            key={item.name}
            className="flex flex-col gap-1 border-4 border-foreground bg-card p-2"
          >
            <span className="w-fit border-2 border-foreground bg-secondary px-1 text-xs">
              {item.category}
            </span>
            <span className="font-heading leading-tight">{item.name}</span>
            <span className="text-xs leading-snug">{item.blurb}</span>
            <span className={cn(MOCK_BUTTON, "mt-auto")}>{visual.installLabel}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SetupMock({ visual }: { visual: SetupVisual }) {
  return (
    <div className="w-full max-w-[34rem] space-y-3">
      <ol className="grid gap-3 sm:grid-cols-2">
        {visual.steps.map((step) => (
          <li key={step.title} className="space-y-2 border-4 border-foreground bg-card p-3">
            <span className="font-heading">{step.title}</span>
            {step.fields.map((field) => (
              <div key={field.label} className="space-y-1 text-xs">
                <span>{field.label}</span>
                <div className={cn(MOCK_FIELD, field.secret && "tracking-widest")}>
                  {field.value}
                </div>
              </div>
            ))}
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-2 border-2 border-dashed border-foreground px-2 py-1 text-xs">
        <Lock aria-hidden="true" className="size-3.5" />
        {visual.secretNote}
      </p>
    </div>
  );
}
