import { Box } from "../../shared/ui/Box.tsx";
import { List } from "../../shared/ui/List.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ProviderApiKeyNote(props: StackProps) {
  return (
    <Box
      padding="2"
      rounded="md"
      textSize="xs"
      my="4"
      tone="white"
      fill="green"
      className="shadow"
      {...props}
    />
  );
}

export function ProviderBillingChecklist(props: StackProps) {
  return <List space="4" textAlign="start" ps="4" marker="disc" {...props} />;
}
