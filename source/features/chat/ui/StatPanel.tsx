import { Panel } from "./Panel.tsx";

import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";
import type { ReactNode } from "react";

export function StatPanel({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Panel className="flex flex-col gap-2">
      <StatLabel>{title}</StatLabel>
      <p className="text-slate-900 dark:text-white font-semibold text-base">{children}</p>
    </Panel>
  );
}
