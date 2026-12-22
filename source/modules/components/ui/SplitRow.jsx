import { Stack } from "./Stack.jsx";

// A row that pushes its children to opposite ends.
// Every other prop goes to Stack.
export function SplitRow({ align = "center", ...props }) {
  return <Stack layout="row" justify="between" align={align} {...props} />;
}
