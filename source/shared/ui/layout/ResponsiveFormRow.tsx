import { Column } from "../Column.tsx";
import type { StackProps } from "../Stack.tsx";

export function ResponsiveFormRow(props: StackProps) {
  return <Column responsiveRow align="stretch" alignSm="end" gap="3" {...props} />;
}
