import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A row that wraps onto more lines.
// Every other prop goes to Stack.
export function WrappingRow(props: StackProps) {
  return <Stack layout="wrap" {...props} />;
}
