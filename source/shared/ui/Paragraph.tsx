import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A paragraph; `scale`, `tone` and `weight` set its look.
// Every other prop goes to Text.
export function Paragraph(props: TextProps) {
  return <Text as="p" {...props} />;
}
