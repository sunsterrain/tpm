import { Stack } from "./Stack.jsx";

// A centred row of buttons or links, usually at the end of a dialog.
// Every other prop goes to Stack.
export function CenteredActions(props) {
  return (
    <Stack
      textAlign="center"
      layout="row"
      align="center"
      justify="center"
      {...props}
    />
  );
}
