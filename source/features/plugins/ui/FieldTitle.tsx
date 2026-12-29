import { BlockFieldLabel } from "../../../shared/ui/fields/BlockFieldLabel.tsx";
import type { ReactNode } from "react";

export function FieldTitle({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <BlockFieldLabel>{label}</BlockFieldLabel>
      <div className="text-xs text-slate-500 dark:text-slate-400">{children}</div>
    </div>
  );
}
