import { Stack } from "../../../shared/ui/Stack.jsx";

export function ItalicEmptyNote(props) {
  return (
    <Stack
      textAlign="center"
      tone="soft"
      px="4"
      pb="4"
      pt="1"
      extraClassName="italic"
      textSize="sm"
      {...props}
    />
  );
}
