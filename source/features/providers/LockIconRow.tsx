import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function LockIconRow(props: StackProps) {
  return <CenteredRow gap="1" textSize="sm" weight="semibold" tone="positive" {...props} />;
}
