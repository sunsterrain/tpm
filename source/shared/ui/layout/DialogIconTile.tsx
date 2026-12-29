import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function DialogIconTile(props: StackProps) {
  return (
    <Stack
      tone="link"
      fill="blue"
      box="10"
      layout="row"
      align="center"
      justify="center"
      rounded="xl"
      shrinkNone
      {...props}
    />
  );
}
