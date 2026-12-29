import { Panel } from "./Panel.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";
import type { ReactNode } from "react";

export function StatPanel({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Panel layout="column" gap="2">
      <StatLabel>{title}</StatLabel>
      <Paragraph tone="strong" weight="semibold" scale="base">
        {children}
      </Paragraph>
    </Panel>
  );
}
