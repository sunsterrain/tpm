import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// A paragraph that reports an error.
// Every other prop goes to Text.
export function ErrorMessage({
  scale = "sm",
  ...props
}: Omit<TextProps, "scale"> & { scale?: "xs" | "sm" }) {
  return <Text as="p" tone="error" scale={scale} {...props} />;
}
