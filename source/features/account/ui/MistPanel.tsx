import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MistPanel(props: StackProps) {
  return <Column gap="4" padding="4" rounded="xl" fill="mist" {...props} />;
}
