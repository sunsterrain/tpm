import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ApiKeysAreLockedRow(props: StackProps) {
  return (
    <CenteredRow
      tone="white"
      className="bg-red-900"
      padding="2"
      textSize="xs"
      weight="medium"
      gap="2"
      extraClassName="border-white/20"
      borderTop
      {...props}
    />
  );
}
