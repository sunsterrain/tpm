import { Stack } from "./Stack.jsx";

// A flex column.
// Every other prop goes to Stack.
export function Column(props) {
  return <Stack layout="column" {...props} />;
}
