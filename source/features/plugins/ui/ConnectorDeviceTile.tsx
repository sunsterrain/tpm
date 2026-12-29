import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ConnectorDeviceTile(props: StackProps) {
  return (
    <Stack
      box="14"
      layout="row"
      align="center"
      justify="center"
      padding="3"
      rounded="lg"
      bordered
      shrinkNone
      className="sm:w-16 sm:h-16"
      {...props}
    />
  );
}
