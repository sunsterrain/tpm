import { Stack } from "../../../shared/ui/Stack.jsx";

// A rounded, lightly tinted box that groups related settings.
// Every other prop goes to Stack.
export function Panel(props) {
  return <Stack surface="panel" {...props} />;
}
