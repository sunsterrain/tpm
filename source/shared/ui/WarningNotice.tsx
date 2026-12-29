import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// An amber box for a warning.
// Every other prop goes to Stack, so spacing and size are props here too.
export function WarningNotice(props: StackProps) {
  return <Stack surface="warningNotice" {...props} />;
}
