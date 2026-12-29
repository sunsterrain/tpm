import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function MyAccountSection(props: StackProps) {
  return <Stack layout="block" weight="semibold" mb="0.5" tone="whiteSoft" {...props} />;
}
