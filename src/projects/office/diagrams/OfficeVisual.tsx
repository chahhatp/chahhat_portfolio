import type { OfficeVisual as Visual } from "../officeTypes";
import { BeforeAfterMock, CodeSample, DashboardMock } from "./EngineMocks";
import { FlowDiagram } from "./FlowDiagram";
import { MarketplaceMock, SetupMock } from "./IntegrationMocks";
import { ScheduleMock, StatusMock } from "./OperationsMocks";
import { VisualFigure } from "./VisualFigure";

function Drawing({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case "flow":
      return <FlowDiagram visual={visual} />;
    case "marketplace":
      return <MarketplaceMock visual={visual} />;
    case "setup":
      return <SetupMock visual={visual} />;
    case "status":
      return <StatusMock visual={visual} />;
    case "beforeAfter":
      return <BeforeAfterMock visual={visual} />;
    case "schedule":
      return <ScheduleMock visual={visual} />;
    case "code":
      return <CodeSample visual={visual} />;
    case "dashboard":
      return <DashboardMock visual={visual} />;
  }
}

/** One recreated visual from content.ts, drawn by its `kind`. */
export function OfficeVisual({ visual }: { visual: Visual }) {
  return (
    <VisualFigure caption={visual.caption} picture={visual.kind !== "code"}>
      <Drawing visual={visual} />
    </VisualFigure>
  );
}
