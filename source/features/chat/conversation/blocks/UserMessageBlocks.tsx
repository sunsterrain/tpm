import { Column } from "../../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";

export function UserMessageBlocks(props: StackProps) {
  return <Column align="start" justify="start" gap="2" fullWidth mb="2" mt="1" {...props} />;
}
