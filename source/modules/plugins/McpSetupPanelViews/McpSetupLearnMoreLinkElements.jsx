import { Box } from "../../components/ui/Box.jsx";
import { CheckIcon } from "../../icons/CheckIcon.jsx";
import { FieldLabel } from "../../components/ui/FieldLabel.jsx";
import { Label } from "../../components/ui/Label.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function McpRemoteConnectorUrlSection(props) {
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

export function StatusLabel(props) {
  return (
    <FieldLabel
      weight="semibold"
      scale="sm"
      layout="rowStart"
      gap="2"
      {...props}
    />
  );
}

export function McpLocationRow(props) {
  return (
    <Row
      className="items-baseline"
      justify="start"
      gap="2"
      align="none"
      {...props}
    />
  );
}

export function RecommendedConnectorTag(props) {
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

export function ConnectorChoiceCard(props) {
  return (
    <Label
      layout="block"
      rounded="lg"
      bordered
      cursor="pointer"
      shadow="md"
      {...props}
    />
  );
}

export function ConnectorChoiceHeader(props) {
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

export function ConnectorChoiceTags(props) {
  return <Row justify="end" justifySm="center" gap="2" wrapItems {...props} />;
}

export function ConnectorChoiceTag(props) {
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

export function ConnectorFeatureList(props) {
  return (
    <Stack space="2" padding="4" textSize="sm" weight="normal" {...props} />
  );
}

export function ConnectorFeatureCheck(props) {
  return (
    <CheckIcon
      className="w-4 h-4 text-green-500 inline align-middle"
      {...props}
    />
  );
}

export function ServerReadyRow(props) {
  return (
    <Row
      justify="start"
      gap="2"
      textSize="base"
      weight="medium"
      tone="successLight"
      {...props}
    />
  );
}

export function ConnectorUrlBox(props) {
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
