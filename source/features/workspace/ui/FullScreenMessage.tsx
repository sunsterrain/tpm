import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FullScreenMessage(props: StackProps) {
  return <Column align="center" justify="center" padding="4" minScreen {...props} />;
}
