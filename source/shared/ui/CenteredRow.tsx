import type { CSSProperties } from "react";
import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

// A row centred both ways.
// Every other prop goes to Stack.
export function CenteredRow(props: Omit<StackProps, "style"> & { style?: CSSProperties }) {
  return <Stack layout="row" align="center" justify="center" {...props} />;
}
