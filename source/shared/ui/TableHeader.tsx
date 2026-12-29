import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// The heading of a table column, with the looks of Text.
// Every other prop goes to Text.
export function TableHeader(props: TextProps) {
  return <Text as="th" {...props} />;
}
