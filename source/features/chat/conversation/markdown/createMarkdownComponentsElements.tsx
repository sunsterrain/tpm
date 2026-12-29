import { CodeText } from "../../../../shared/ui/CodeText.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";

export function ColorSwatch(props: StackProps) {
  return (
    <Stack
      box="4"
      layout="inlineBlock"
      rounded="md"
      bordered
      line="light"
      ms="1"
      className="m-0 align-middle"
      {...props}
    />
  );
}

export function CitationPill(props: TextProps) {
  return (
    <Text
      tone="link"
      layout="inlineRow"
      scale="xs"
      weight="medium"
      gap="0.5"
      rounded="base"
      px="1"
      py="0.5"
      cursor="pointer"
      vertical="middle"
      className="mx-0.5 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 h-6"
      {...props}
    />
  );
}

export function DownloadPill(props: TextProps) {
  return (
    <Text
      tone="grayLight"
      layout="inlineRow"
      fill="grayDim"
      scale="xs"
      weight="medium"
      gap="1"
      rounded="base"
      px="1.5"
      py="0.5"
      ms="2"
      cursor="pointer"
      vertical="middle"
      className="mx-0.5 h-6 hover:bg-gray-200 dark:hover:bg-gray-600"
      {...props}
    />
  );
}

export function InlineCodeText(props: TextProps) {
  return (
    <CodeText
      line="gray"
      rounded="base"
      px="1"
      fill="grayMist"
      border
      className="inline dark:bg-gray-900"
      {...props}
    />
  );
}
