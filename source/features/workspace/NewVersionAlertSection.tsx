import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NewVersionAlertSection(props: StackProps) {
  return (
    <Stack
      fill="blue"
      layout="row"
      align="center"
      gap="3"
      padding="2.5"
      rounded="xl"
      className="ring-1 ring-inset ring-blue-100 dark:ring-blue-400/20"
      {...props}
    />
  );
}
