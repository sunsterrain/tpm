import { Box } from "../shared/ui/Box.tsx";
import { Stack } from "../shared/ui/Stack.tsx";
import type { StackProps } from "../shared/ui/Stack.tsx";

export function UnexpectedStorageErrorSection(props: StackProps) {
  return <Stack textSize="xl" textAlign="center" weight="semibold" tone="red" {...props} />;
}

export function StorageErrorExplanation(props: StackProps) {
  return (
    <Box
      line="yellowSoft"
      fill="yellowSoft"
      fullWidth
      padding="3"
      rounded="base"
      textSize="sm"
      textAlign="start"
      bordered
      className="text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
}

export function StorageErrorAdvice(props: StackProps) {
  return <Stack mt="1" textSize="xs" tone="warningInk" space="2" {...props} />;
}
