import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A flex column.
// Every other prop goes to Stack.
export function Column(props: StackProps) {
  return <Stack layout="column" {...props} />;
}
