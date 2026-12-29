import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NoUsageLimitsNote(props: StackProps) {
  return <Stack py="8" textAlign="center" textSize="sm" tone="bodyLight" {...props} />;
}
