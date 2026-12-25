import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function OpenAiAgentsSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="start"
      gap="1"
      fullWidth
      overflow="xAuto"
      pe="6"
      className="md:w-fit flex-nowrap no-scrollbar sm:pe-0"
      {...props}
    />
  );
}

export function ComposerAlertDot(props) {
  return (
    <Text
      box="2"
      rounded="full"
      position="absolute"
      inlineBlock
      fill="orange"
      className="bottom-[0.9px] -end-[0.8px]"
      {...props}
    />
  );
}
