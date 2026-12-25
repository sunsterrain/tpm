import { Stack } from "./Stack.jsx";

// A list, with the looks of Stack.
// Every other prop goes to Stack.
export function List(props) {
  return <Stack as="ul" {...props} />;
}
