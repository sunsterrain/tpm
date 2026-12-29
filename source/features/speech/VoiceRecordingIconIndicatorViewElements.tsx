import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function VoiceRecordingTextIndicatorCard(props: StackProps) {
  return <Box textSize="base" my="2" nowrap className="animate-listening" {...props} />;
}

export function VoiceInputUnsupportedNote(props: StackProps) {
  return <Stack my="2" tone="error" weight="semibold" textAlign="center" {...props} />;
}

export function VoiceLanguageArea(props: StackProps) {
  return <Stack my="4" px="2" className="max-w-[250px]" mx="auto" {...props} />;
}

export function StartTalkingCard(props: StackProps) {
  return (
    <Box
      line="gray"
      fill="grayLight"
      padding="2"
      rounded="md"
      textSize="sm"
      my="4"
      bordered
      preLine
      {...props}
    />
  );
}
