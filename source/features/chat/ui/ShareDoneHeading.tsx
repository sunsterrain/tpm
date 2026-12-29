import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ShareDoneHeading(props: StackProps) {
  return <Stack my="4" textSize="lg" textAlign="center" weight="bold" {...props} />;
}
