import { Stack } from "./Stack.jsx";

// An amber box for a warning.
// Every other prop goes to Stack, so spacing and size are props here too.
export function WarningNotice(props) {
  return <Stack surface="warningNotice" {...props} />;
}
