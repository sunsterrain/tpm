import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function ComboboxOptionTitle(props: StackProps) {
  return (
    <Stack
      tone="strong"
      textSize="base"
      weight="normal"
      extraClassName="leading-normal"
      shrinkNone
      truncate
      fitWidth
      {...props}
    />
  );
}
