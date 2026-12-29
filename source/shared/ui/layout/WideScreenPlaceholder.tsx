import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function WideScreenPlaceholder(props: StackProps) {
  return <Stack hidden align="center" justify="center" gap="2" fullWidth mx="auto" {...props} />;
}
