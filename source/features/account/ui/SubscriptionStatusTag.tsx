import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SubscriptionStatusTag(props: StackProps) {
  return (
    <Stack
      caps
      layout="inlineBlock"
      rounded="base"
      textSize="fine"
      weight="semibold"
      px="2"
      py="0.5"
      tone="white"
      {...props}
    />
  );
}
