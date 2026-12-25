import { Stack } from "../Stack.jsx";

export function StoreEmptyNote(props) {
  return (
    <Stack
      textSize="sm"
      tone="soft"
      padding="2"
      textAlign="center"
      {...props}
    />
  );
}
