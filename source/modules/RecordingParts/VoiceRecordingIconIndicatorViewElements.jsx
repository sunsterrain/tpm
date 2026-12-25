import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function VoiceRecordingTextIndicatorCard(props) {
  return (
    <Box
      textSize="base"
      my="2"
      nowrap
      className="animate-listening"
      {...props}
    />
  );
}

export function SorryYourBrowserDeviceDoesNoSection(props) {
  return (
    <Stack
      my="2"
      tone="error"
      weight="semibold"
      textAlign="center"
      {...props}
    />
  );
}

export function VoiceLanguageArea(props) {
  return <Stack my="4" px="2" className="max-w-[250px]" mx="auto" {...props} />;
}

export function StartTalkingCard(props) {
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
