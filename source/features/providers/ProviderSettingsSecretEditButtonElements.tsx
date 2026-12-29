import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function SavedSecretRow(props: StackProps) {
  return (
    <Stack
      fill="gray"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      h="11"
      className="text-neutral-400 dark:text-neutral-500"
      {...props}
    />
  );
}

export function MaskedSecretText(props: TextProps) {
  return <Text minZero grow truncate scale="sm" tone="strong" {...props} />;
}
