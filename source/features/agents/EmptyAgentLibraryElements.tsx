import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NoAgentsYetSection(props: StackProps) {
  return <Stack fullWidth maxWidth="lg" mx="auto" px="4" {...props} />;
}

export function EmptyAgentLibraryFrame(props: StackProps) {
  return <Stack hidden className="sm:flex" justify="center" mt="10" mb="20" {...props} />;
}
