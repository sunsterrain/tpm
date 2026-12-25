import { Stack } from "./Stack.jsx";

// The label around or beside a form field, with the looks of Stack.
// Every other prop goes to Stack.
export function Label(props) {
  return <Stack as="label" {...props} />;
}
