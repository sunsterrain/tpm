import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function AccountMenuSection(props: StackProps) {
  return <Stack textSize="sm" textAlign="start" pt="1" pb="1" {...props} />;
}
