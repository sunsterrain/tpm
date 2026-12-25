import { Text } from "./Text.jsx";

// Text that keeps its line breaks, with the looks of Text.
// Every other prop goes to Text.
export function Preformatted(props) {
  return <Text as="pre" {...props} />;
}
