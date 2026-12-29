import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function LibraryActionLabel(props: TextProps) {
  return (
    <Text
      tone="grayQuiet"
      transition="all"
      className="group-hover:text-black dark:group-hover:text-white"
      {...props}
    />
  );
}

export function CreateChatacterMenu(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="solid"
      layout="inlineCenter"
      rounded="xl"
      gap="2"
      transition="colors"
      overflowHidden
      outlineOffset
      h="10"
      joined="end"
      sideLine="start"
      className="p-2.5 border-black border-opacity-40"
      {...props}
    />
  );
}

export function AgentsCreateMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      ring="black"
      placement="end"
      fill="popup"
      rounded="lg"
      offset="2"
      layer="20"
      grow="topEnd"
      quiet
      shadow="md"
      className="-me-1 dark:ring-white/[15%]"
      {...props}
    />
  );
}

export function AgentsImportJsonMenuItem(props: ButtonProps) {
  return (
    <Button
      layout="row"
      gap="2"
      scale="sm"
      padding="md"
      wrap="nowrap"
      tone="strong"
      className="rounded-[5px] justify-end hover:bg-slate-100 dark:hover:bg-white/20"
      {...props}
    />
  );
}

export function CharacterListHeader(props: StackProps) {
  return (
    <Box
      fill="main"
      align="center"
      justify="between"
      gap="5"
      px="6"
      py="4"
      hidden
      layer="10"
      insetTo="top"
      className="lg:flex lg:sticky"
      {...props}
    />
  );
}

export function StickyAgentHeaderMobileSection(props: StackProps) {
  return (
    <Stack
      fill="main"
      layout="block"
      space="2"
      fullWidth
      position="sticky"
      pyLg="4"
      pb="1.5"
      pt="4"
      px="6"
      layer="10"
      insetTo="top"
      className="lg:hidden"
      {...props}
    />
  );
}

export function LibraryActionsRow(props: ComponentProps<typeof Row>) {
  return <Row justify="end" gap="2" grow align="none" {...props} />;
}

export function LibraryToolbarRow(props: ComponentProps<typeof Row>) {
  return <Row antialiased rounded="xl" justify="start" fullWidth className="sm:w-fit" {...props} />;
}

export function AgentsHistoryVersionCancelButton(props: ButtonProps) {
  return (
    <Button
      layout="inlineRow"
      tone="grayStrong"
      rounded="md"
      weight="medium"
      gap="1"
      transition="colors"
      scale="sm"
      padding="iconMd"
      box="square"
      wrap="nowrap"
      border
      blockedWhenDisabled
      line="transparent"
      className="-me-2 sm:me-0 h-fit sm:h-auto sm:aspect-auto sm:px-4 sm:py-2 sm:bg-gray-200 hover:bg-gray-300 dark:sm:bg-gray-700 dark:hover:bg-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-600 disabled:bg-gray-100 dark:disabled:bg-gray-800 dark:focus-visible:ring-offset-black"
      {...props}
    />
  );
}
