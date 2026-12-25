import { CodeText } from "../../../shared/ui/CodeText.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function ToolCallTitle(props) {
  return (
    <h3
      className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white"
      {...props}
    />
  );
}

export function ToolCallFunctionName(props) {
  return (
    <CodeText
      tone="soft"
      scale="xs"
      block
      mt="0.5"
      breakAll
      className="leading-4"
      {...props}
    />
  );
}

export function FailedText(props) {
  return <Text scale="xs" layout="inlineFlex" gap="1" noShrink {...props} />;
}

export function ToolCallMessage(props) {
  return <Paragraph px="4" py="4" scale="xs" tone="grayMuted" {...props} />;
}

export function ErrorSection(props) {
  return (
    <Stack
      overflow="hidden"
      rounded="xl"
      bordered
      line="danger"
      className="dark:border-red-900"
      {...props}
    />
  );
}

export function ErrorRow(props) {
  return (
    <SplitRow
      gap="3"
      px="4"
      py="2"
      borderBottom
      line="danger"
      fill="danger"
      className="dark:border-red-900 dark:bg-red-950/30"
      {...props}
    />
  );
}

export function ErrorHeading(props) {
  return (
    <Heading
      level={4}
      layout="row"
      gap="2"
      scale="sm"
      weight="medium"
      tone="danger"
      {...props}
    />
  );
}
