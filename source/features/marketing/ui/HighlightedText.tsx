import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

// Text on a yellow marker background.
// Every other prop goes to Text.
export function HighlightedText(props: TextProps) {
  return <Text tone="highlight" {...props} />;
}
