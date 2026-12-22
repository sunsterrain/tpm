import { Text } from "./Text.jsx";

// A paragraph; `scale`, `tone` and `weight` set its look.
// Every other prop goes to Text.
export function Paragraph(props) {
  return <Text as="p" {...props} />;
}
