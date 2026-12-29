import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MemoryScopeBadge(props: StackProps) {
  return (
    <Stack mt="0.5" noShrink rounded="full" padding="1.5" extraClassName="text-white" {...props} />
  );
}
