import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ReactNode } from "react";

export function RangeEndLabels({ start, end }: { start: ReactNode; end: ReactNode }) {
  return (
    <SplitRow tone="captionGray" textSize="xs">
      <div>{start}</div>
      <div>{end}</div>
    </SplitRow>
  );
}
