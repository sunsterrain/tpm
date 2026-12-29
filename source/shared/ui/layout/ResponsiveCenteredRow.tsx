import { Column } from "../Column.tsx";
import type { StackProps } from "../Stack.tsx";

export function ResponsiveCenteredRow(props: StackProps) {
  return <Column responsiveRow align="center" justify="center" gap="2" {...props} />;
}
