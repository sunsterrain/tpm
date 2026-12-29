import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// Text that keeps its line breaks, with the looks of Text.
// Every other prop goes to Text.
export function Preformatted(props: TextProps) {
  return <Text as="pre" {...props} />;
}
