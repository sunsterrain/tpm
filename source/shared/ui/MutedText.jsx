import { Text } from "./Text.jsx";

// Small grey text under a title or a field.
// Every other prop goes to Text, so spacing and size are props here too.
export function MutedText({ as = "div", ...props }) {
  return <Text as={as} look="muted" {...props} />;
}
