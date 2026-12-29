import { Box } from "../../../shared/ui/Box.tsx";
import { GrowingTextArea } from "../../../shared/ui/GrowingTextArea.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { GrowingTextAreaProps } from "../../../shared/ui/GrowingTextArea.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function InlineCharacterLabel(props: StackProps) {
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

export function ActiveAgentRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" fullWidth padding="2" {...props} />;
}

export function ChatSearchPopup(props: StackProps) {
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

export function ChatInputTextboxText(props: GrowingTextAreaProps) {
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

export function ComposerTextAreaFrame({
  editing,
  ...props
}: Omit<StackProps, "editing"> & { editing: boolean }) {
  return <Stack fullWidth position="relative" className={editing ? "editing" : ""} {...props} />;
}
