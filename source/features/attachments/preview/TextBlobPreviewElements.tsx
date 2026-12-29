import { Box } from "../../../shared/ui/Box.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Preformatted } from "../../../shared/ui/Preformatted.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function TextPreviewScrollArea(props: StackProps) {
  return <Stack minHeightZero grow overflow="auto" fill="page" {...props} />;
}

export function TruncatedPreviewNote(props: TextProps) {
  return (
    <Paragraph
      tone="amberInk"
      scale="xs"
      px="4"
      py="2"
      sideLine="bottom"
      className="border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/10"
      {...props}
    />
  );
}

export function MarkdownPreview(props: StackProps) {
  return <Box prose="small" padding="4" paddingSm="6" breakWords maxWidth="none" {...props} />;
}

export function PlainTextPreview(props: TextProps) {
  return (
    <Preformatted
      tone="ink"
      wrapText="keepAndWrap"
      scale="xs"
      padding="4"
      leading="5"
      mono
      flushMargin
      {...props}
    />
  );
}
