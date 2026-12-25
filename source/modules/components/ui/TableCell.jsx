import { Text } from "./Text.jsx";

// A cell of a table, with the looks of Text.
// Every other prop goes to Text.
export function TableCell(props) {
  return <Text as="td" {...props} />;
}
