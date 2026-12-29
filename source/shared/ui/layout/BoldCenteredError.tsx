import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function BoldCenteredError(props: StackProps) {
  return <Stack textSize="sm" weight="semibold" tone="error" textAlign="center" {...props} />;
}
