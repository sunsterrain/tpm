import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function ScrollingPane(props: StackProps) {
  return <Stack grow overflow="yAuto" minHeightZero scrollbar {...props} />;
}
