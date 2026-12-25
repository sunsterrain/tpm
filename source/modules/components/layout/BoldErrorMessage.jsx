import { Stack } from "../ui/Stack.jsx";

export function BoldErrorMessage(props) {
  return (
    <Stack textSize="sm" weight="semibold" my="2" tone="error" {...props} />
  );
}
