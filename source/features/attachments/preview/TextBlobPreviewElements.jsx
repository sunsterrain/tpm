import { Box } from "../../../shared/ui/Box.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Preformatted } from "../../../shared/ui/Preformatted.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function TextPreviewScrollArea(props) {
  return <Stack minHeightZero grow overflow="auto" fill="page" {...props} />;
}

export function TruncatedPreviewNote(props) {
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

export function MarkdownPreview(props) {
  return (
    <Box
      prose="small"
      padding="4"
      paddingSm="6"
      breakWords
      maxWidth="none"
      {...props}
    />
  );
}

export function PlainTextPreview(props) {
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
