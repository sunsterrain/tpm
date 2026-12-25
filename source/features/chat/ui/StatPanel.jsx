import { Panel } from "./Panel.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.jsx";

export function StatPanel({ title, children }) {
  return (
    <Panel layout="column" gap="2">
      <StatLabel>{title}</StatLabel>
      <Paragraph tone="strong" weight="semibold" scale="base">
        {children}
      </Paragraph>
    </Panel>
  );
}
