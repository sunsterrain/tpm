import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function UnlinkConfirmation(props: StackProps) {
  return <Column mt="3" responsiveRow justifySm="center" gap="2" {...props} />;
}
