import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A link, with the looks of Text.
// Every other prop goes to Text.
export function Anchor(props: TextProps) {
  return <Text as="a" {...props} />;
}
