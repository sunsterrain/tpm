import { WrappingRow } from "../WrappingRow.tsx";
import type { StackProps } from "../Stack.tsx";

export function WrappingAttachmentRow(props: StackProps) {
  return <WrappingRow align="center" justify="start" gap="2" mb="2" {...props} />;
}
