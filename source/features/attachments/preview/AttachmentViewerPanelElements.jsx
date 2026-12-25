import { Box } from "../../../shared/ui/Box.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";

export function AttachmentViewerPanelsection(props) {
  return (
    <section
      className="flex h-full min-h-0 flex-col border-s border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
      {...props}
    />
  );
}

export function AttachmentToolbar(props) {
  return (
    <Row
      noShrink
      gap="1"
      borderBottom
      line="slate"
      px="3"
      py="1"
      extraClassName="pt-safe-offset-1"
      {...props}
    />
  );
}

export function AttachmentTitleRow(props) {
  return (
    <Row
      minZero
      grow
      className="items-baseline"
      gap="2.5"
      align="none"
      {...props}
    />
  );
}

export function AttachmentTitle(props) {
  return <Heading minZero truncate scale="sm" weight="semibold" {...props} />;
}

export function AttachmentDetailsText(props) {
  return (
    <Paragraph
      className="max-w-[45%]"
      noShrink
      truncate
      scale="xs"
      extraClassName="leading-5"
      tone="soft"
      {...props}
    />
  );
}

export function AttachmentErrorMessage(props) {
  return <Stack px="4" py="3" textSize="sm" tone="danger" {...props} />;
}

export function LoadingPreviewRow(props) {
  return (
    <CenteredRow
      gap="2"
      position="absolute"
      textSize="sm"
      fill="slateMist"
      edges="all"
      className="dark:bg-zinc-800"
      {...props}
    />
  );
}

export function FileCard(props) {
  return (
    <Box
      line="slateGlass"
      fill="page"
      fullWidth
      padding="6"
      rounded="2xl"
      textAlign="center"
      bordered
      maxWidth="sm"
      {...props}
    />
  );
}

export function AttachmentTypeTile(props) {
  return (
    <Stack
      tone="soft"
      fill="slate"
      box="16"
      layout="row"
      align="center"
      justify="center"
      rounded="2xl"
      mb="4"
      mx="auto"
      {...props}
    />
  );
}

export function UnsupportedFileTitle(props) {
  return (
    <Heading level={3} breakWords scale="base" weight="semibold" {...props} />
  );
}

export function UnsupportedFileNote(props) {
  return <Paragraph mt="5" scale="sm" leading="6" tone="soft" {...props} />;
}
