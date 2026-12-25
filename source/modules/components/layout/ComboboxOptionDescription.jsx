import { Stack } from "../ui/Stack.jsx";

export function ComboboxOptionDescription(props) {
  return (
    <Stack
      textSize="xs"
      tone="body"
      weight="normal"
      truncate
      fullWidth
      {...props}
    />
  );
}
