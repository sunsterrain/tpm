import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function AuthenticationFailedColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="2" padding="4" {...props} />;
}
