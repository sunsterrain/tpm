import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function CurrentCharacterRow(props) {
  return <CenteredRow px="4" mb="8" maxWidth="md" mx="auto" {...props} />;
}

export function TrainingMRow(props) {
  return (
    <CenteredRow
      px="2"
      mt="8"
      mb="2"
      tone="captionGray"
      weight="semibold"
      textSize="sm"
      gap="2"
      {...props}
    />
  );
}

export function CharacterSummaryFrame(props) {
  return (
    <Stack
      className="chat-messages-container"
      mx="auto"
      fullWidth
      pb="10"
      {...props}
    />
  );
}

export function WelcomeMessageBox(props) {
  return <Stack px="4" rounded="lg" maxWidth="2xl" mx="auto" {...props} />;
}

export function EndOfChatSection(props) {
  return (
    <Stack
      py="10"
      textAlign="center"
      textSize="xs"
      tone="captionGray"
      {...props}
    />
  );
}
