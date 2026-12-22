import { Stack } from "./Stack.jsx";

// A row that wraps onto more lines.
// Every other prop goes to Stack.
export function WrappingRow(props) {
  return <Stack layout="wrap" {...props} />;
}
