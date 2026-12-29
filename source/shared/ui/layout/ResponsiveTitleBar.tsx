import { Column } from "../Column.tsx";
import type { StackProps } from "../Stack.tsx";

export function ResponsiveTitleBar(props: StackProps) {
  return <Column align="start" justify="between" gap="2" fullWidth responsiveRow {...props} />;
}
