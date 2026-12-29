import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function DeviceKeyRow(props: StackProps) {
  return (
    <Stack
      tone="strong"
      fill="slate"
      layout="row"
      align="center"
      gap="3"
      rounded="xl"
      textSize="base"
      px="4"
      h="11"
      {...props}
    />
  );
}
