import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function StorageGaugeTrack(props: StackProps) {
  return (
    <Stack
      my="2"
      className="h-4"
      fullWidth
      extraClassName="bg-green-500"
      rounded="lg"
      overflow="hidden"
      position="relative"
      {...props}
    />
  );
}
