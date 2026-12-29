import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function CurrentCharacterRow(props: StackProps) {
  return <CenteredRow px="4" mb="8" maxWidth="md" mx="auto" {...props} />;
}

export function TrainingMRow(props: StackProps) {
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

export function CharacterSummaryFrame(props: StackProps) {
  return <Stack className="chat-messages-container" mx="auto" fullWidth pb="10" {...props} />;
}

export function WelcomeMessageBox(props: StackProps) {
  return <Stack px="4" rounded="lg" maxWidth="2xl" mx="auto" {...props} />;
}

export function EndOfChatSection(props: StackProps) {
  return <Stack py="10" textAlign="center" textSize="xs" tone="captionGray" {...props} />;
}
