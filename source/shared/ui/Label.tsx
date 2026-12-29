import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// The label around or beside a form field, with the looks of Stack.
// Every other prop goes to Stack.
export function Label(props: StackProps) {
  return <Stack as="label" {...props} />;
}
