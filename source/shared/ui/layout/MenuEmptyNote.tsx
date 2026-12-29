import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function MenuEmptyNote(props: StackProps) {
  return <Stack textSize="sm" textAlign="center" tone="body" py="2" {...props} />;
}
