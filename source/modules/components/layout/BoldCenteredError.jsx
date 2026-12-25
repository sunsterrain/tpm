import { Stack } from "../ui/Stack.jsx";

export function BoldCenteredError(props) {
  return (
    <Stack
      textSize="sm"
      weight="semibold"
      tone="error"
      textAlign="center"
      {...props}
    />
  );
}
