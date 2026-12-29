import type { CSSProperties } from "react";
import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

type BoxProps = Omit<StackProps, "decoding" | "loading" | "style" | "className" | "src"> & {
  decoding?: string;
  loading?: string;
  style?: CSSProperties;
  className?: string | undefined;
  src?: string;
};

// A block that lays out nothing itself: an overlay, a badge, a line of text.
// Every other prop goes to Stack.
export function Box(props: BoxProps) {
  return <Stack {...props} />;
}
