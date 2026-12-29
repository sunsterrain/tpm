import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function StoreHeaderRow(props: StackProps) {
  return <WrappingRow align="center" justify="between" gap="2" noShrink pb="4" {...props} />;
}
