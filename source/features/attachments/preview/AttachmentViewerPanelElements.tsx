import { Box } from "../../../shared/ui/Box.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function AttachmentViewerSplit(props: ComponentProps<"section">) {
  return (
    <section
      className="flex h-full min-h-0 flex-col border-s border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
      {...props}
    />
  );
}

export function AttachmentToolbar(props: ComponentProps<typeof Row>) {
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

export function AttachmentTitleRow(props: ComponentProps<typeof Row>) {
  return <Row minZero grow className="items-baseline" gap="2.5" align="none" {...props} />;
}

export function AttachmentTitle(props: ComponentProps<typeof Heading>) {
  return <Heading minZero truncate scale="sm" weight="semibold" {...props} />;
}

export function AttachmentDetailsText(props: TextProps) {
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

export function AttachmentErrorMessage(props: StackProps) {
  return <Stack px="4" py="3" textSize="sm" tone="danger" {...props} />;
}

export function LoadingPreviewRow(props: StackProps) {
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

export function FileCard(props: StackProps) {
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

export function AttachmentTypeTile(props: StackProps) {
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

export function UnsupportedFileTitle(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} breakWords scale="base" weight="semibold" {...props} />;
}

export function UnsupportedFileNote(props: TextProps) {
  return <Paragraph mt="5" scale="sm" leading="6" tone="soft" {...props} />;
}
