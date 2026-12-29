import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function BoldErrorMessage(props: StackProps) {
  return <Stack textSize="sm" weight="semibold" my="2" tone="error" {...props} />;
}
