import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { CloudIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { CloudOutlineIcon } from "../../icons/CloudOutlineIcon.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { DisconnectedPlugIcon } from "../../icons/DisconnectedPlugIcon.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SidebarLayoutIcon } from "../../icons/SidebarLayoutIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function McpConnectorLoginBackButton(props) {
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

export function YourDeviceRow(props) {
  return <Row align="start" justify="center" gap="3" gapSm="6" {...props} />;
}

export function DeviceIcon(props) {
  return (
    <SidebarLayoutIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400"
      {...props}
    />
  );
}

export function ServerConnectorLine(props) {
  return (
    <Box
      grow
      position="relative"
      className="h-px bg-gray-300 dark:bg-gray-600"
      {...props}
    />
  );
}

export function ConnectorTile(props) {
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

export function ConnectorIcon(props) {
  return (
    <DisconnectedPlugIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 dark:text-purple-400"
      {...props}
    />
  );
}

export function ServerIconLarge(props) {
  return (
    <CloudOutlineIcon
      className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400"
      {...props}
    />
  );
}

export function McpConnectorItem(props) {
  return (
    <Button
      rounded="lg"
      fullWidth
      transition="all"
      align="start"
      padding="card"
      {...props}
    />
  );
}

export function ConnectorOptionRadio(props) {
  return (
    <CenteredRow
      rounded="full"
      mt="0.5"
      shrinkNone
      box="5"
      sideLine="thick"
      {...props}
    />
  );
}

export function CheckingColumn(props) {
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

export function CloudConnectorIcon(props) {
  return (
    <CloudIcon
      className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0"
      {...props}
    />
  );
}

export function PrivateConnectorIcon(props) {
  return (
    <DisconnectedPlugIcon
      className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0"
      {...props}
    />
  );
}

export function OnlineText(props) {
  return (
    <Text
      scale="xs"
      tone="success"
      className="dark:text-green-400"
      weight="medium"
      {...props}
    />
  );
}

export function SetupRequiredText(props) {
  return (
    <Text
      scale="xs"
      className="text-yellow-600 dark:text-yellow-400"
      weight="medium"
      {...props}
    />
  );
}

export function ConnectedTo0PrivateConnectorAText(props) {
  return (
    <Paragraph
      scale="sm"
      weight="medium"
      className="text-green-900 dark:text-green-100"
      {...props}
    />
  );
}

export function PrivateConnectorNote(props) {
  return (
    <Paragraph
      scale="xs"
      className="text-green-700 dark:text-green-300"
      mt="1"
      {...props}
    />
  );
}

export function McpConnectorPrivateSetupLink(props) {
  return (
    <button
      className="font-mono underline hover:text-green-800 dark:hover:text-green-200 transition-colors"
      {...props}
    />
  );
}

export function LoginRequiredCard(props) {
  return (
    <Box
      line="yellowSoft"
      fill="yellowSoft"
      padding="4"
      rounded="lg"
      mb="6"
      bordered
      {...props}
    />
  );
}

export function LoginRequiredText(props) {
  return (
    <Paragraph
      scale="sm"
      weight="medium"
      className="text-yellow-900 dark:text-yellow-100"
      {...props}
    />
  );
}

export function ConnectorLoginNote(props) {
  return (
    <Paragraph
      scale="xs"
      className="text-yellow-700 dark:text-yellow-300"
      mt="1"
      {...props}
    />
  );
}
