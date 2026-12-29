import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SubscriptionCard(props: StackProps) {
  return <Column rounded="lg" bordered line="slateGlass" fill="glass" padding="4" {...props} />;
}
