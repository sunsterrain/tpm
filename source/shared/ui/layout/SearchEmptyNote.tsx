import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function SearchEmptyNote(props: StackProps) {
  return (
    <Stack padding="2" textAlign="center" antialiased cursor="default" tone="body" {...props} />
  );
}
