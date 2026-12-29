import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A list, with the looks of Stack.
// Every other prop goes to Stack.
export function List(props: StackProps) {
  return <Stack as="ul" {...props} />;
}
