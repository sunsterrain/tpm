// A small panel with a soft title over one strong value.
import { Panel } from "../ui/Panel.jsx";
import { Paragraph } from "../ui/Paragraph.jsx";
export function StatPanel({ title, children }) {
  return (
    <Panel layout="column" gap="2">
      <Paragraph scale="sm" tone="soft" layout="row" gap="1">
        {title}
      </Paragraph>
      <Paragraph tone="strong" weight="semibold" scale="base">
        {children}
      </Paragraph>
    </Panel>
  );
}
