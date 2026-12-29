import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A row that pushes its children to opposite ends.
// Every other prop goes to Stack.
export function SplitRow({
  align = "center",
  ...props
}: Omit<StackProps, "align"> & { align?: any }) {
  return <Stack layout="row" justify="between" align={align} {...props} />;
}
