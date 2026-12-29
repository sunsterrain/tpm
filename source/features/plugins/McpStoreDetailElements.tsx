import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { CodeText } from "../../shared/ui/CodeText.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function InstallRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow align="start" gap="4" mb="6" wrapItems {...props} />;
}

export function McpServerIcon(props: ComponentProps<"img">) {
  return <img className="w-12 h-12 rounded-lg object-contain flex-shrink-0" {...props} />;
}

export function McpServerTitle(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="xl" weight="semibold" mb="1" {...props} />;
}

export function TrustedConnectorsWarning(props: TextProps) {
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

export function RequiresApprovalCard(props: StackProps) {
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

export function McpsStoreDetailWarningToggle(props: ButtonProps) {
  return <Button fullWidth layout="row" gap="2" align="start" {...props} />;
}

export function WarningExpandedChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" {...props} />
  );
}

export function WarningCollapsedChevron(props: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" {...props} />
  );
}

export function CurrentlyOnlyAccSection(props: StackProps) {
  return <Stack mt="3" pt="3" borderTop line="danger" className="dark:border-red-600" {...props} />;
}

export function CurrentlyOnlyAccText(props: TextProps) {
  return <Paragraph tone="dangerStrong" scale="sm" weight="medium" mb="3" {...props} />;
}

export function YourWorkspaceRedirectUrlText(props: TextProps) {
  return <Paragraph tone="dangerStrong" scale="sm" weight="medium" mb="1" {...props} />;
}

export function OauthCallbackText(props: TextProps) {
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

export function McpToolNameTag(props: TextProps) {
  return <Text px="2" py="1" fill="grayDim" rounded="base" scale="sm" {...props} />;
}

export function McpsStoreDetailShowAllToolsButton(props: ButtonProps) {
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
