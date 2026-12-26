import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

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

export function ComposerActionsRow({ inert, ...props }) {
  return (
    <GrowingLabelRow
      inert={inert}
      className={inert ? "opacity-50 grayscale" : "scroll-indicator-gradient"}
      {...props}
    />
  );
}
