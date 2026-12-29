import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// Inline content laid out in a vertically centred row.
// Every other prop goes to Text.
export function InlineRow(props: TextProps) {
  return <Text layout="row" {...props} />;
}
