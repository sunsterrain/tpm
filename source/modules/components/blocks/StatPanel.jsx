// A small panel with a soft title over one strong value.
import { Panel } from "../ui/Panel.jsx";
import { Paragraph } from "../ui/Paragraph.jsx";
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
