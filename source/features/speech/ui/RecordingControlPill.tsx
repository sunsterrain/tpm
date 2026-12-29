import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function RecordingControlPill(props: StackProps) {
  return (
    <Stack
      layout="inline"
      align="center"
      justify="center"
      padding="6"
      rounded="full"
      spaceX="2"
      transition="all"
      className="bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 hover:bg-gray-200"
      {...props}
    />
  );
}
