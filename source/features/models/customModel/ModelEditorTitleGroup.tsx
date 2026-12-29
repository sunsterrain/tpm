import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ModelEditorTitleGroup(props: StackProps) {
  return <Stack layout="inline" align="center" justify="start" shrinkNone fullWidth {...props} />;
}
