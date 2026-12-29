import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// Small grey text under a title or a field.
// Every other prop goes to Text, so spacing and size are props here too.
export function MutedText({
  as = "div",
  ...props
}: Omit<TextProps, "as"> & { as?: "p" | "div" | "span" }) {
  return <Text as={as} look="muted" {...props} />;
}
