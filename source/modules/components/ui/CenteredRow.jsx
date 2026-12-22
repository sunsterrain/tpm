import { Stack } from "./Stack.jsx";

// A row centred both ways.
// Every other prop goes to Stack.
export function CenteredRow(props) {
  return <Stack layout="row" align="center" justify="center" {...props} />;
}
