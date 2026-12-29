import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A row, vertically centred unless `align` says otherwise (`none` sets no alignment class).
// Every other prop goes to Stack.
export function Row({ align = "center", ...props }: Omit<StackProps, "align"> & { align?: any }) {
  return <Stack layout="row" align={align} {...props} />;
}
