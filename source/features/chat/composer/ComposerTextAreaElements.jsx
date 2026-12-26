import { Box } from "../../../shared/ui/Box.jsx";
import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function InlineCharacterLabel(props) {
  return (
    <Stack
      tone="body"
      layout="row"
      fullWidth
      textSize="sm"
      pb="0.5"
      spaceX="1"
      truncate
      fill="slateMist"
      className="rounded-t-xl -mb-1 dark:bg-slate-950"
      {...props}
    />
  );
}

export function ActiveAgentRow(props) {
  return <Row justify="start" gap="2" fullWidth padding="2" {...props} />;
}

export function ChatSearchPopup(props) {
  return (
    <Box
      ringLine="glass"
      fill="page"
      position="absolute"
      padding="2"
      rounded="xl"
      mx="0"
      overflow="hidden"
      layer="50"
      edges="start"
      shadow="lg"
      fitHeight
      className="dark:bg-[--main-dark-popup-color] w-[calc(100vw-2rem)] sm:w-[330px] focus:outline-none bottom-full -translate-y-2"
      {...props}
    />
  );
}

export function ChatInputTextboxText(props) {
  return (
    <GrowingTextArea
      tone="gray"
      hint="slate"
      rounded="md"
      fullWidth
      font="normal"
      fixedSize
      fill="clear"
      block
      noBorder
      p="3"
      {...props}
    />
  );
}

export function ComposerTextAreaFrame({ editing, ...props }) {
  return <Stack fullWidth position="relative" className={editing ? "editing" : ""} {...props} />;
}
