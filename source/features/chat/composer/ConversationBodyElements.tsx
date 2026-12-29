import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ChatSpaceMiddlePartSection(props: StackProps) {
  return (
    <Stack
      growWide
      overflow="yAuto"
      extraClassName="overflow-x-hidden"
      fullWidth
      minHeightZero
      scrollbar
      {...props}
    />
  );
}

export function TemporaryChatSection(props: StackProps) {
  return (
    <Stack
      tone="white"
      fill="black"
      px="4"
      py="1"
      rounded="full"
      weight="medium"
      fitWidth
      mx="auto"
      {...props}
    />
  );
}

export function WelcomeMessageColumn(props: StackProps) {
  return (
    <Column
      prose="small"
      px="10"
      mb="10"
      extraClassName="org-welcome-message"
      textAlign="center"
      align="center"
      {...props}
    />
  );
}

export function ChatInitialContextButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="md"
      layout="inlineRow"
      gap="2"
      scale="sm"
      cursor="pointer"
      tone="grayMuted"
      fill="grayLight"
      justify="start"
      className="hover:bg-gray-200 dark:hover:bg-gray-700"
      {...props}
    />
  );
}

export function DismissPluginAuthenticationSection(props: StackProps) {
  return (
    <Stack
      position="relative"
      padding="4"
      textSize="sm"
      rounded="md"
      bordered
      tone="captionGray"
      line="medium"
      className="dark:border-gray-700"
      {...props}
    />
  );
}

export function CustomModelMissingNotice(props: StackProps) {
  return <Box textSize="xs" textAlign="end" pt="4" tone="warning" pe="4" italic {...props} />;
}

export function ConversationActionsRow(props: ComponentProps<typeof Row>) {
  return <Row align="start" justify="center" wrapItems gap="2" px="4" {...props} />;
}

export function ChatSearchKeywordButton(props: ButtonProps) {
  return (
    <Button
      rounded="full"
      padding="cozy"
      scale="xs"
      border
      line="medium"
      className="hover:bg-gray-50"
      layout="rowCenter"
      gap="2"
      extraClassName="dark:border-gray-500 dark:hover:bg-zinc-700"
      {...props}
    />
  );
}

export function ChatErrorBuyLicenseButton(props: ButtonProps) {
  return (
    <Button
      variant="success"
      rounded="full"
      weight="semibold"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="base"
      padding="y2"
      className="px-5"
      {...props}
    />
  );
}
