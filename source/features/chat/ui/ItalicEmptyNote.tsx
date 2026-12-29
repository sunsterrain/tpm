import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ItalicEmptyNote(props: StackProps) {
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
