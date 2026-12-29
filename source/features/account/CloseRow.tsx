import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function CloseRow(props: StackProps) {
  return <WrappingRow mt="4" align="center" justify="center" gap="2" {...props} />;
}
