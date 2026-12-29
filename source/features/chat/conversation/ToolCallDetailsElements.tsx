import { CodeText } from "../../../shared/ui/CodeText.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ToolCallTitle(props: ComponentProps<"h3">) {
  return (
    <h3
      className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white"
      {...props}
    />
  );
}

export function ToolCallFunctionName(props: TextProps) {
  return (
    <CodeText tone="soft" scale="xs" block mt="0.5" breakAll className="leading-4" {...props} />
  );
}

export function FailedText(props: TextProps) {
  return <Text scale="xs" layout="inlineFlex" gap="1" noShrink {...props} />;
}

export function ToolCallMessage(props: TextProps) {
  return <Paragraph px="4" py="4" scale="xs" tone="grayMuted" {...props} />;
}

export function ErrorSection(props: StackProps) {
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

export function ErrorRow(props: ComponentProps<typeof SplitRow>) {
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

export function ErrorHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading level={4} layout="row" gap="2" scale="sm" weight="medium" tone="danger" {...props} />
  );
}
