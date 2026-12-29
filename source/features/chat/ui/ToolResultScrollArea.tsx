import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ToolResultScrollArea(props: StackProps) {
  return <Stack padding="4" space="3" className="max-h-80" overflow="auto" {...props} />;
}
