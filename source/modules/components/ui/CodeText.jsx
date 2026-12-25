import { Text } from "./Text.jsx";

// A piece of code, with the looks of Text.
// Every other prop goes to Text.
export function CodeText(props) {
  return <Text as="code" {...props} />;
}
