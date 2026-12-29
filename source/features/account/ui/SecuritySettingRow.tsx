import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SecuritySettingRow(props: StackProps) {
  return <Column gap="1" responsiveRow alignSm="center" justifySm="between" gapSm="4" {...props} />;
}
