import { Box } from "../../shared/ui/Box.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { FieldLabelProps } from "../../shared/ui/FieldLabel.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function McpRemoteConnectorUrlSection(props: StackProps) {
  return (
    <Stack
      space="4"
      mt="4"
      borderTop
      line="light"
      pt="4"
      extraClassName="dark:border-slate-700"
      {...props}
    />
  );
}

export function StatusLabel(props: FieldLabelProps) {
  return <FieldLabel weight="semibold" scale="sm" layout="rowStart" gap="2" {...props} />;
}

export function McpLocationRow(props: ComponentProps<typeof Row>) {
  return <Row className="items-baseline" justify="start" gap="2" align="none" {...props} />;
}

export function RecommendedConnectorTag(props: StackProps) {
  return (
    <Stack
      className="bg-blue-500"
      px="3"
      py="1"
      rounded="lg"
      extraClassName="text-white"
      {...props}
    />
  );
}

export function ConnectorChoiceCard({
  selected,
  ...props
}: Omit<StackProps, "selected"> & { selected: boolean }) {
  return (
    <Label
      layout="block"
      rounded="lg"
      bordered
      cursor="pointer"
      shadow="md"
      className={
        selected ? "border-blue-500 ring-1 ring-blue-500" : "dark:border-zinc-600 border-gray-200"
      }
      {...props}
    />
  );
}

export function ConnectorChoiceHeader(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      borderBottom
      line="light"
      className="dark:border-zinc-400"
      gap="2"
      py="3"
      px="4"
      {...props}
    />
  );
}

export function ConnectorChoiceTags(props: ComponentProps<typeof Row>) {
  return <Row justify="end" justifySm="center" gap="2" wrapItems {...props} />;
}

export function ConnectorChoiceTag(props: TextProps) {
  return (
    <Text
      scale="xs"
      weight="semibold"
      tone="captionGray"
      className="bg-gray-200 dark:bg-slate-700"
      rounded="full"
      px="2"
      py="1"
      {...props}
    />
  );
}

export function ConnectorFeatureList(props: StackProps) {
  return <Stack space="2" padding="4" textSize="sm" weight="normal" {...props} />;
}

export function ConnectorFeatureCheck(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className="w-4 h-4 text-green-500 inline align-middle" {...props} />;
}

export function ServerReadyRow(props: ComponentProps<typeof Row>) {
  return (
    <Row justify="start" gap="2" textSize="base" weight="medium" tone="successLight" {...props} />
  );
}

export function ConnectorUrlBox(props: StackProps) {
  return (
    <Box
      padding="2"
      rounded="md"
      textSize="xs"
      fill="grayMist"
      mono
      className="dark:bg-slate-700"
      {...props}
    />
  );
}
