import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function ComboboxOptionDescription(props: StackProps) {
  return <Stack textSize="xs" tone="body" weight="normal" truncate fullWidth {...props} />;
}
