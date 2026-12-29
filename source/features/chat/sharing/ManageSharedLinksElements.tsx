import { Anchor } from "../../../shared/ui/Anchor.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function SharedLinksLoadingOverlay(props: StackProps) {
  return (
    <Stack
      edges="topStart"
      layout="row"
      align="center"
      justify="center"
      fullWidth
      position="absolute"
      fullHeight
      fill="black"
      layer="10"
      className="bg-opacity-5"
      {...props}
    />
  );
}

export function SharedLinksToolbar(props: ComponentProps<typeof Row>) {
  return <Row fullWidth mb="4" mt="6" align="none" {...props} />;
}

export function SharedLinksTabs(props: ComponentProps<typeof Row>) {
  return (
    <Row align="start" justify="start" gap="2" overflow="auto" nowrap pt="1" pb="3" {...props} />
  );
}

export function ManageSharedLinksTypeTab({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      rounded="md"
      layout="inlineRow"
      gap="2"
      transition="colors"
      scale="sm"
      padding="cozy"
      border
      focusOutline="none"
      w="fit"
      justify="between"
      className={
        selected
          ? "bg-blue-100 hover:bg-blue-200 text-black border-blue-500 dark:bg-gray-700 dark:text-white"
          : "bg-gray-100 hover:bg-gray-200 border-transparent dark:bg-gray-800 dark:text-gray-300 text-gray-700"
      }
      {...props}
    />
  );
}

export function SelectedLinksRow(props: ComponentProps<typeof Row>) {
  return <Row rounded="full" textSize="sm" px="2" py="1.5" fill="grayMist" {...props} />;
}

export function ManageSharedLinksClearSelectionButton(props: StackProps) {
  return (
    <Box
      rounded="full"
      cursor="pointer"
      me="1"
      className="hover:bg-gray-200 dark:hover:bg-zinc-600"
      {...props}
    />
  );
}

export function SharedLinksTable(props: ComponentProps<"table">) {
  return (
    <table
      className="w-full min-w-[540px] divide-y divide-gray-300 dark:divide-gray-600"
      {...props}
    />
  );
}

export function ManageSharedLinksItemOpenLink(props: TextProps) {
  return (
    <Anchor
      layout="row"
      tone="accentLight"
      weight="semibold"
      gap="1"
      justify="center"
      underlineOnHover
      {...props}
    />
  );
}
