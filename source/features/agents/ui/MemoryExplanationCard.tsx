import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MemoryExplanationCard(props: StackProps) {
  return (
    <Stack
      rounded="2xl"
      fill="slateFaint"
      padding="4"
      textSize="base"
      extraClassName="dark:bg-white/5"
      paddingAt600="5"
      {...props}
    />
  );
}
