import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

// A rounded, lightly tinted box that groups related settings.
// Every other prop goes to Stack.
export function Panel(props: StackProps) {
  return <Stack surface="panel" {...props} />;
}
