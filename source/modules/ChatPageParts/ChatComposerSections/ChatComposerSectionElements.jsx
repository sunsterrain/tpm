import { Box } from "../../components/ui/Box.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function SuggestionsPanel(props) {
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

export function TryAskingSection(props) {
  return (
    <Stack layout="grid" gap="2" columns="1" mb="1" columnsSm="2" {...props} />
  );
}

export function SuggestionsHeading(props) {
  return (
    <Box
      tone="soft"
      textSize="xs"
      weight="medium"
      className="col-span-full"
      {...props}
    />
  );
}
