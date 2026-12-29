import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function IndentedFormSection(props: StackProps) {
  return <Stack ps="7" pe="2" pt="2" pb="2" space="4" {...props} />;
}
