import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function SideChatWindowSection(props: StackProps) {
  return (
    <Stack
      layout="column"
      line="grayStrong"
      align="center"
      justify="center"
      position="fixed"
      rounded="2xl"
      overflow="hidden"
      bordered
      fill="white"
      shadow="lg"
      className="z-[200] dark:bg-black"
      {...props}
    />
  );
}

export function CloseSection(props: StackProps) {
  return (
    <Stack
      line="gray"
      fill="codeGray"
      layout="row"
      align="center"
      justify="center"
      fullWidth
      noShrink
      position="relative"
      px="4"
      py="4"
      borderBottom
      unselectable
      className="cursor-move rounded-t-xl"
      {...props}
    />
  );
}

export function SideChatCloseButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="full"
      transition="colors"
      padding="icon"
      cursor="pointer"
      position="absolute"
      insetTo="middle"
      edge="end2"
      className="hover:bg-gray-200 dark:hover:bg-gray-700"
      {...props}
    />
  );
}

export function SideChatArrowTile(props: StackProps) {
  return (
    <Stack
      box="6"
      layout="row"
      align="center"
      justify="center"
      position="absolute"
      pb="1"
      group
      tone="grayPale"
      insetTo="bottom"
      className="right-0 pr-1 cursor-se-resize dark:text-gray-600"
      {...props}
    />
  );
}
