import { Text } from "./Text.tsx";
import type { TextProps } from "./Text.tsx";

// Text that only screen readers announce.
// Every other prop goes to Text.
export function ScreenReaderText(props: TextProps) {
  return <Text srOnly {...props} />;
}
