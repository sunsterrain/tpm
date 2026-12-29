import { Box } from "../Box.tsx";
import type { StackProps } from "../Stack.tsx";

export function PingingDot(props: StackProps) {
  return <Box box="2" rounded="full" fill="dot" className="animate-ping" {...props} />;
}
