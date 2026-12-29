import { Box } from "../Box.tsx";
import type { StackProps } from "../Stack.tsx";

export function ToggleDescription(props: StackProps) {
  return <Box fullWidth textSize="xs" tone="captionGray" ms="2" {...props} />;
}
