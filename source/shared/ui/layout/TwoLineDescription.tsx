import { Box } from "../Box.tsx";
import type { StackProps } from "../Stack.tsx";

export function TwoLineDescription(props: StackProps) {
  return <Box tone="soft" textSize="xs" weight="normal" lineClamp="2" {...props} />;
}
