import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ChatSpaceBeginningPartColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="center"
      fullWidth
      minZero
      padding="2"
      line="light"
      className="min-h-[54px] border-bottom-2 backdrop-blur-md"
      {...props}
    />
  );
}

type CurrentChatTitleProps = Omit<ComponentProps<typeof Row>, "leavesRoomForBuyButton"> & {
  leavesRoomForBuyButton: boolean | undefined;
};

export function CurrentChatTitle({ leavesRoomForBuyButton, ...props }: CurrentChatTitleProps) {
  return (
    <Row
      justify="end"
      fullWidth
      weight="semibold"
      gapX="2"
      tone="black"
      ms="auto"
      className={leavesRoomForBuyButton ? "pe-32 sm:pe-48" : ""}
      {...props}
    />
  );
}

export function ChatHeaderTemporaryChatButton({
  isTemporaryChat,
  ...props
}: Omit<ButtonProps, "isTemporaryChat"> & { isTemporaryChat: boolean }) {
  return (
    <Button
      slateOutline
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      gap="2"
      transition="all"
      scale="sm"
      position="relative"
      outlineOffset
      disabledCursor
      group
      h="9"
      className={
        isTemporaryChat
          ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
          : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
      }
      {...props}
    />
  );
}

export function PinnedMessageCount(props: TextProps) {
  return (
    <Text
      box="4"
      tone="white"
      scale="xs"
      weight="normal"
      rounded="full"
      position="absolute"
      className="bg-slate-500 -bottom-0.5 -end-0.5"
      {...props}
    />
  );
}

export function HeaderCountBadge(props: TextProps) {
  return (
    <Text
      layout="inlineCenter"
      box="5"
      scale="xs"
      weight="semibold"
      rounded="full"
      position="relative"
      transition="all"
      squareAspect
      group
      className="bg-slate-400 dark:bg-slate-500"
      {...props}
    />
  );
}

export function HeaderInfoBadge(props: TextProps) {
  return (
    <Text
      layout="row"
      rounded="full"
      fill="white"
      justify="center"
      className="w-3.5 h-3.5 dark:bg-slate-900"
      {...props}
    />
  );
}

export function ChatHeaderMoreButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      layout="inlineCenter"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      transition="colors"
      box="square"
      outlineOffset
      gapX="1.5"
      w="9"
      {...props}
    />
  );
}

export function HeaderActionItem(props: StackProps) {
  return (
    <Stack
      hoverFill="glassPressed"
      tone="strong"
      layout="row"
      align="center"
      justify="between"
      fullWidth
      rounded="lg"
      gapX="1"
      px="2"
      py="1"
      cursor="pointer"
      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      {...props}
    />
  );
}

export function HeaderActionLabel(props: TextProps) {
  return <Text layout="start" grow scale="sm" weight="normal" antialiased {...props} />;
}
