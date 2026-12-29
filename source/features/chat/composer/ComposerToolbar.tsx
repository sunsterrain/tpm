import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ComposerToolbar(props: StackProps) {
  return <WrappingRow align="center" justify="between" gapX="4" gapY="1" pb="1" {...props} />;
}
