import { Button } from "../../../shared/ui/Button.tsx";
import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ChatFileActionsTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      layout="rowCenter"
      rounded="lg"
      transition="colors"
      padding="iconMd"
      box="square"
      {...props}
    />
  );
}

export function ChatFileActionsPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      rounded="panel"
      padding="2"
      anchorGap="4"
      offset="1"
      layer="80"
      {...props}
    />
  );
}

export function FileFilterRow(props: ComponentProps<typeof Row>) {
  return <Row gap="1.5" overflow="xAuto" growToFill className="no-scrollbar" {...props} />;
}

export function ChatFilesFilterButton({
  isSelected,
  ...props
}: Omit<ButtonProps, "isSelected"> & { isSelected: boolean }) {
  return (
    <Button
      rounded="full"
      weight="medium"
      transition="all"
      scale="sm"
      padding="compact"
      wrap="nowrap"
      outlineOffset
      outlineColor="blueBright"
      className={
        isSelected
          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
          : "text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 dark:text-gray-200 dark:hover:text-white dark:bg-gray-700 dark:hover:bg-gray-600"
      }
      {...props}
    />
  );
}

export function NoChatFilesNote(props: StackProps) {
  return <Stack py="10" textAlign="center" textSize="sm" tone="soft" {...props} />;
}

export function ChatFileCard(props: StackProps) {
  return (
    <Stack
      position="relative"
      rounded="xl"
      overflow="hidden"
      bordered
      squareAspect
      group
      fill="slate"
      line="slateLight"
      className="dark:border-white/15"
      {...props}
    />
  );
}

export function AttachmentSection(props: StackProps) {
  return (
    <Stack
      position="absolute"
      insetTo="bottom"
      className="inset-x-0"
      px="2"
      pb="2"
      textAlign="center"
      {...props}
    />
  );
}

export function ChatFileTypeMark(props: StackProps) {
  return (
    <Stack
      box="6"
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      rounded="md"
      className="top-1.5 end-1.5 bg-white/90 dark:bg-black/60"
      {...props}
    />
  );
}

export function ChatFileOverlay(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="end"
      justify="between"
      gap="1"
      position="absolute"
      padding="1.5"
      transition="opacity"
      opacity="none"
      insetTo="bottom"
      className="inset-x-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-100"
      {...props}
    />
  );
}

export function ChatFileListRow(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="between"
      gapSm="2"
      transition="all"
      className="hover:bg-slate-900/10 active:bg-slate-900/20 dark:hover:bg-white/15 dark:active:bg-white/20 hover:rounded-xl"
      {...props}
    />
  );
}

export function ChatFileIconTile(props: TextProps) {
  return (
    <Text
      layout="row"
      fill="slateGlassFaint"
      box="9"
      noShrink
      rounded="lg"
      overflowHidden
      justify="center"
      {...props}
    />
  );
}

export function ChatFileSize(props: TextProps) {
  return <Text scale="sm" tone="soft" truncate nowrap {...props} />;
}
