import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function PluginSection(props: StackProps) {
  return <Stack marker="disc" space="2" px="4" mt="4" {...props} />;
}
