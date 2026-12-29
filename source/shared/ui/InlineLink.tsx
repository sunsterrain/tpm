import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// An underlined blue link inside a sentence.
// Every other prop goes to Text, so spacing and size are props here too.
export function InlineLink(props: TextProps) {
  return <Text as="a" look="inlineLink" {...props} />;
}
