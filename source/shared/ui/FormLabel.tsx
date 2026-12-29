import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// The bold name of a form field.
// Every other prop goes to Text, so spacing and size are props here too.
export function FormLabel({
  as = "label",
  ...props
}: Omit<TextProps, "as"> & { as?: "div" | "span" | "label" }) {
  return <Text as={as} look="fieldLabel" {...props} />;
}
