import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function CenteredErrorNote(props: StackProps) {
  return <Stack textSize="sm" textAlign="center" tone="error" my="4" {...props} />;
}
