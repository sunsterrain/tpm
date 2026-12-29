import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ChatInfoRow(props: StackProps) {
  return <WrappingRow textSize="sm" align="center" gap="2" tone="soft" {...props} />;
}
