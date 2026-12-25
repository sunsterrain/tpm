import { Stack } from "../ui/Stack.jsx";

export function SearchEmptyNote(props) {
  return (
    <Stack
      padding="2"
      textAlign="center"
      antialiased
      cursor="default"
      tone="body"
      {...props}
    />
  );
}
