import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ImportFailureMessage(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      padding="8"
      textAlign="center"
      textSize="sm"
      tone="grayMuted"
      {...props}
    />
  );
}

export function DynamicImportLoading(props: StackProps) {
  return (
    <Stack layout="row" align="center" justify="center" padding="8" tone="grayFaint" {...props} />
  );
}
