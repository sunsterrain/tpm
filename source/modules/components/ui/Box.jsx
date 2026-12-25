import { Stack } from "./Stack.jsx";

// A block that lays out nothing itself: an overlay, a badge, a line of text.
// Every other prop goes to Stack.
export function Box(props) {
  return <Stack {...props} />;
}
