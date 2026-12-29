import { Box } from "../../shared/ui/Box.tsx";
import { CodeText } from "../../shared/ui/CodeText.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function FilesSection(props: StackProps) {
  return <Stack space="3" px="4" py="3" textSize="xs" {...props} />;
}

export function ToolboxTaskDescription(props: TextProps) {
  return <Paragraph tone="grayStrongSoft" scale="sm" leading="6" breakWords {...props} />;
}

export function ToolboxSessionDetails(props: ComponentProps<"dl">) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2" {...props} />
  );
}

export function ToolboxCodeChip(props: TextProps) {
  return (
    <CodeText
      tone="grayBody"
      fill="grayLight"
      rounded="base"
      px="1.5"
      py="0.5"
      maxWidth="full"
      breakAll
      {...props}
    />
  );
}

export function ToolboxSessionValue(props: ComponentProps<"dd">) {
  return <dd className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200" {...props} />;
}

export function ToolboxCodeHeader(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      borderTop
      line="light"
      px="4"
      py="1"
      extraClassName="dark:border-gray-700"
      {...props}
    />
  );
}

export function ToolboxCodeArea(props: StackProps) {
  return (
    <Box overflow="auto" fill="grayFaint" className="max-h-96 dark:bg-gray-900/50" {...props} />
  );
}
