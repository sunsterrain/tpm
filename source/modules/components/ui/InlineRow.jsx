import { Text } from "./Text.jsx";

// Inline content laid out in a vertically centred row.
// Every other prop goes to Text.
export function InlineRow(props) {
  return <Text layout="row" {...props} />;
}
