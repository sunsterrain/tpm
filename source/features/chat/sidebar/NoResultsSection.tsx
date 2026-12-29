import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function NoResultsSection(props: StackProps) {
  return <Stack space="1" extraClassName="text-gray-500" textAlign="center" my="2" {...props} />;
}
