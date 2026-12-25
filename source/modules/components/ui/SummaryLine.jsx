import { Text } from "./Text.jsx";

// The line of a <details> block that opens it, with the looks of Text.
// Every other prop goes to Text.
export function SummaryLine(props) {
  return <Text as="summary" {...props} />;
}
