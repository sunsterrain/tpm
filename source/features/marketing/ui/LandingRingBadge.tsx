import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingRingBadge(props: StackProps) {
  return (
    <CenteredRow
      fitWidth
      gap="2"
      px="3"
      py="1"
      rounded="full"
      className="ring-1 ring-slate-300"
      textSize="sm"
      weight="medium"
      {...props}
    />
  );
}
