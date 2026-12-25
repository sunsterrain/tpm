import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { CodeText } from "../../components/ui/CodeText.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function InstallRow(props) {
  return <SplitRow align="start" gap="4" mb="6" wrapItems {...props} />;
}

export function McpServerIcon(props) {
  return (
    <img
      className="w-12 h-12 rounded-lg object-contain flex-shrink-0"
      {...props}
    />
  );
}

export function McpServerTitle(props) {
  return <Heading level={3} scale="xl" weight="semibold" mb="1" {...props} />;
}

export function OnlyUseConnectorsFromDeveloperText(props) {
  return (
    <Paragraph
      fill="amberSoft"
      scale="sm"
      weight="medium"
      rounded="md"
      px="3"
      py="2"
      border
      className="border-amber-200 dark:border-amber-700 text-amber-800 dark:text-amber-300"
      {...props}
    />
  );
}

export function RequiresApprovalCard(props) {
  return (
    <Box
      fill="redSoft"
      rounded="md"
      px="3"
      py="3"
      bordered
      line="danger"
      className="dark:border-red-700"
      {...props}
    />
  );
}

export function McpsStoreDetailWarningToggle(props) {
  return <Button fullWidth layout="row" gap="2" align="start" {...props} />;
}

export function WarningExpandedChevron(props) {
  return (
    <ChevronDownIcon
      className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0"
      {...props}
    />
  );
}

export function WarningCollapsedChevron(props) {
  return (
    <ChevronRightIcon
      className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0"
      {...props}
    />
  );
}

export function CurrentlyOnlyAccSection(props) {
  return (
    <Stack
      mt="3"
      pt="3"
      borderTop
      line="danger"
      className="dark:border-red-600"
      {...props}
    />
  );
}

export function CurrentlyOnlyAccText(props) {
  return (
    <Paragraph
      tone="dangerStrong"
      scale="sm"
      weight="medium"
      mb="3"
      {...props}
    />
  );
}

export function YourWorkspaceRedirectUrlText(props) {
  return (
    <Paragraph
      tone="dangerStrong"
      scale="sm"
      weight="medium"
      mb="1"
      {...props}
    />
  );
}

export function OauthCallbackText(props) {
  return (
    <CodeText
      fill="whiteGrayDeep"
      scale="xs"
      rounded="base"
      px="2"
      py="1"
      grow
      line="danger"
      border
      breakAll
      className="dark:border-red-600 text-red-900 dark:text-red-100"
      {...props}
    />
  );
}

export function McpToolNameTag(props) {
  return (
    <Text px="2" py="1" fill="grayDim" rounded="base" scale="sm" {...props} />
  );
}

export function McpsStoreDetailShowAllToolsButton(props) {
  return (
    <Button
      padding="mini"
      tone="grayMuted"
      hoverTone="accentLight"
      scale="sm"
      cursor="pointer"
      underlineOnHover
      {...props}
    />
  );
}
