import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NoPromptsYetSection(props: StackProps) {
  return <Stack fullWidth maxWidth="md" mx="auto" px="4" {...props} />;
}

export function CreateNewPromptSection(props: StackProps) {
  return <Stack hidden className="sm:flex" justify="center" gap="2" mb="6" {...props} />;
}
