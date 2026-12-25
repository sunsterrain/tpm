import { Stack } from "../ui/Stack.jsx";

export function CenteredErrorNote(props) {
  return (
    <Stack textSize="sm" textAlign="center" tone="error" my="4" {...props} />
  );
}
