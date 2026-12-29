import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// The line of a <details> block that opens it, with the looks of Text.
// Every other prop goes to Text.
export function SummaryLine(props: TextProps) {
  return <Text as="summary" {...props} />;
}
