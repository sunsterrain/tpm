import { Text } from "./Text.jsx";

// The heading of a table column, with the looks of Text.
// Every other prop goes to Text.
export function TableHeader(props) {
  return <Text as="th" {...props} />;
}
