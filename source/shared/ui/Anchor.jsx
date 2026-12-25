import { Text } from "./Text.jsx";

// A link, with the looks of Text.
// Every other prop goes to Text.
export function Anchor(props) {
  return <Text as="a" {...props} />;
}
