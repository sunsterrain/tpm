import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ReactNode } from "react";

export function TotalRow({ label, message }: { label: ReactNode; message: ReactNode }) {
  return (
    <SplitRow weight="semibold" tone="body">
      <div>{label}</div>
      <div>{message}</div>
    </SplitRow>
  );
}
