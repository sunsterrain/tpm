import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function StoreEmptyNote(props: StackProps) {
  return <Stack textSize="sm" tone="soft" padding="2" textAlign="center" {...props} />;
}
