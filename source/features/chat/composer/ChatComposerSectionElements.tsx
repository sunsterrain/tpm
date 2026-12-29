import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SuggestionsPanel(props: StackProps) {
  return (
    <Box
      fullWidth
      mx="auto"
      pt="2.5"
      transition="all"
      noPrint
      className="@container/chat-composer"
      {...props}
    />
  );
}

export function TryAskingSection(props: StackProps) {
  return <Stack layout="grid" gap="2" columns="1" mb="1" columnsSm="2" {...props} />;
}

export function SuggestionsHeading(props: StackProps) {
  return <Box tone="soft" textSize="xs" weight="medium" className="col-span-full" {...props} />;
}
