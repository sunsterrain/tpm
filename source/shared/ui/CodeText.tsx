import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A piece of code, with the looks of Text.
// Every other prop goes to Text.
export function CodeText(props: TextProps) {
  return <Text as="code" {...props} />;
}
