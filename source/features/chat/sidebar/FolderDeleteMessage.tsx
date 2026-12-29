import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FolderDeleteMessage(props: StackProps) {
  return <Stack textAlign="center" textSize="sm" tone="gray" mb="4" {...props} />;
}
