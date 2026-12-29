import { Column } from "../Column.tsx";
import type { StackProps } from "../Stack.tsx";

export function DemoPanelColumn(props: StackProps) {
  return <Column fullWidth fullHeight padding="6" gap="3" justify="center" {...props} />;
}
