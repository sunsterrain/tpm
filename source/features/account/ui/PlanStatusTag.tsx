import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function PlanStatusTag(props: StackProps) {
  return (
    <Stack layout="inlineBlock" rounded="md" textSize="xs" px="2" py="1" tone="white" {...props} />
  );
}
