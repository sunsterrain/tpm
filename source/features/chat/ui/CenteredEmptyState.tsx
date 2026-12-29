import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function CenteredEmptyState(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      py="8"
      textAlign="center"
      {...props}
    />
  );
}
