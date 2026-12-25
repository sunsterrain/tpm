import { Box } from "../components/ui/Box.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function FilesSection(props) {
  return <Stack space="3" px="4" py="3" textSize="xs" {...props} />;
}

export function ToolboxTaskDescription(props) {
  return (
    <Paragraph
      tone="grayStrongSoft"
      scale="sm"
      leading="6"
      breakWords
      {...props}
    />
  );
}

export function ToolboxSessionDetails(props) {
  return (
    <dl
      className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2"
      {...props}
    />
  );
}

export function ToolboxCodeChip(props) {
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

export function ToolboxSessionValue(props) {
  return (
    <dd
      className="min-w-0 break-all font-mono text-gray-700 dark:text-gray-200"
      {...props}
    />
  );
}

export function ToolboxCodeHeader(props) {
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

export function ToolboxCodeArea(props) {
  return (
    <Box
      overflow="auto"
      fill="grayFaint"
      className="max-h-96 dark:bg-gray-900/50"
      {...props}
    />
  );
}
