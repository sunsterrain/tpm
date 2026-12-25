import { Text } from "./Text.jsx";

// Text on a yellow marker background.
// Every other prop goes to Text.
export function HighlightedText(props) {
  return <Text tone="highlight" {...props} />;
}
