import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function ComboboxInputFrame(props: StackProps) {
  return (
    <Stack
      fullWidth
      layout="inline"
      align="center"
      position="relative"
      className="h-[44px]"
      {...props}
    />
  );
}
