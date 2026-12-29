import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { CloudOutlineIcon } from "../../shared/icons/CloudOutlineIcon.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { DisconnectedPlugIcon } from "../../shared/icons/DisconnectedPlugIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SidebarLayoutIcon } from "../../shared/icons/SidebarLayoutIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function McpConnectorLoginBackButton(props: ButtonProps) {
  return (
    <Button
      layout="row"
      tone="gray"
      gap="2"
      transition="colors"
      className="mb-4 hover:text-gray-900 dark:hover:text-gray-100"
      {...props}
    />
  );
}

export function YourDeviceRow(props: ComponentProps<typeof Row>) {
  return <Row align="start" justify="center" gap="3" gapSm="6" {...props} />;
}

export function DeviceIcon(props: ComponentProps<typeof SidebarLayoutIcon>) {
  return (
    <SidebarLayoutIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400"
      {...props}
    />
  );
}

export function ServerConnectorLine(props: StackProps) {
  return <Box grow position="relative" className="h-px bg-gray-300 dark:bg-gray-600" {...props} />;
}

export function ConnectorTile(props: StackProps) {
  return (
    <Stack
      box="14"
      layout="row"
      align="center"
      justify="center"
      padding="3"
      rounded="lg"
      bordered
      shrinkNone
      className="bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 sm:w-16 sm:h-16"
      {...props}
    />
  );
}

export function ConnectorIcon(props: ComponentProps<typeof DisconnectedPlugIcon>) {
  return (
    <DisconnectedPlugIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400"
      {...props}
    />
  );
}

export function ServerIconLarge(props: ComponentProps<typeof CloudOutlineIcon>) {
  return (
    <CloudOutlineIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400"
      {...props}
    />
  );
}

export function McpConnectorItem({
  selected,
  ...props
}: Omit<ButtonProps, "selected"> & { selected: boolean }) {
  return (
    <Button
      rounded="lg"
      fullWidth
      transition="all"
      align="start"
      padding="card"
      className={
        selected
          ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
      }
      {...props}
    />
  );
}

export function ConnectorOptionRadio({
  selected,
  ...props
}: Omit<StackProps, "selected"> & { selected: boolean }) {
  return (
    <CenteredRow
      rounded="full"
      mt="0.5"
      shrinkNone
      box="5"
      sideLine="thick"
      className={selected ? "border-blue-500 bg-blue-500" : "border-gray-400 dark:border-gray-500"}
      {...props}
    />
  );
}

export function CheckingColumn(props: StackProps) {
  return (
    <Column
      grow
      responsiveRow
      justifySm="between"
      className="sm:items-start"
      gap="2"
      gapSm="3"
      {...props}
    />
  );
}

export function CloudConnectorIcon(props: {}) {
  return (
    <CloudIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" {...props} />
  );
}

export function PrivateConnectorIcon(props: ComponentProps<typeof DisconnectedPlugIcon>) {
  return (
    <DisconnectedPlugIcon
      className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0"
      {...props}
    />
  );
}

export function OnlineText(props: TextProps) {
  return (
    <Text scale="xs" tone="success" className="dark:text-green-400" weight="medium" {...props} />
  );
}

export function SetupRequiredText(props: TextProps) {
  return (
    <Text scale="xs" className="text-yellow-600 dark:text-yellow-400" weight="medium" {...props} />
  );
}

export function ConnectorConnectedText(props: TextProps) {
  return (
    <Paragraph
      scale="sm"
      weight="medium"
      className="text-green-900 dark:text-green-100"
      {...props}
    />
  );
}

export function PrivateConnectorNote(props: TextProps) {
  return <Paragraph scale="xs" className="text-green-700 dark:text-green-300" mt="1" {...props} />;
}

export function McpConnectorPrivateSetupLink(props: ComponentProps<"button">) {
  return (
    <button
      className="font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"
      {...props}
    />
  );
}

export function LoginRequiredCard(props: StackProps) {
  return (
    <Box line="yellowSoft" fill="yellowSoft" padding="4" rounded="lg" mb="6" bordered {...props} />
  );
}

export function LoginRequiredText(props: TextProps) {
  return (
    <Paragraph
      scale="sm"
      weight="medium"
      className="text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
}

export function ConnectorLoginNote(props: TextProps) {
  return (
    <Paragraph scale="xs" className="text-yellow-700 dark:text-yellow-300" mt="1" {...props} />
  );
}
