import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// The title of a group of form fields, one size up from FormLabel.
// Every other prop goes to Text, so spacing and size are props here too.
export function FormTitle({
  as = "h3",
  ...props
}: Omit<TextProps, "as"> & { as?: "span" | "div" | "h3" }) {
  return <Text as={as} look="fieldTitle" {...props} />;
}
