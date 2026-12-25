import { Stack } from "../Stack.jsx";

export function CenteredErrorNote(props) {
  return (
    <Stack textSize="sm" textAlign="center" tone="error" my="4" {...props} />
  );
}
