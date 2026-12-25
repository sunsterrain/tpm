import { Panel } from "../Panel.jsx";
import { Paragraph } from "../Paragraph.jsx";
import { StatLabel } from "../text/StatLabel.jsx";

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
