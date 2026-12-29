import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function CenteredFeedMessage(props: StackProps) {
  return <Column align="center" justify="center" grow textAlign="center" px="6" {...props} />;
}
