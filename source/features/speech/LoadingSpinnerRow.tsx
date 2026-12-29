import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function LoadingSpinnerRow(props: StackProps) {
  return (
    <CenteredRow
      textSize="xs"
      weight="semibold"
      tone="captionGray"
      gap="2"
      padding="2"
      {...props}
    />
  );
}
