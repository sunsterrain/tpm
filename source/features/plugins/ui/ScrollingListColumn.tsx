import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ScrollingListColumn(props: StackProps) {
  return <Column grow overflow="yAuto" minHeightZero scrollbar gap="4" {...props} />;
}
