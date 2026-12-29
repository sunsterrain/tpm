import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A cell of a table, with the looks of Text.
// Every other prop goes to Text.
export function TableCell(props: TextProps) {
  return <Text as="td" {...props} />;
}
