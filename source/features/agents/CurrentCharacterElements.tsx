import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function CurrentCharacterHeader(props: StackProps) {
  return <Stack mx="auto" mb="4" layout="row" fullWidth align="center" gap="1" {...props} />;
}

export function CurrentCharacterDetailsButton(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      gap="3"
      grow
      minZero
      padding="2"
      rounded="xl"
      textAlign="start"
      transition="colors"
      className="sm:hover:bg-slate-900/5 active:bg-slate-900/10 focus-visible:outline-blue-600 sm:dark:hover:bg-white/5 dark:active:bg-white/10"
      {...props}
    />
  );
}

export function CurrentCharacterDescriptionText(props: TextProps) {
  return <Text block truncate scale="sm" tone="body" {...props} />;
}

export function CharacterWarningMark(props: TextProps) {
  return <Text ms="auto" noShrink padding="1" tone="danger" {...props} />;
}

export function CharacterDescription(props: StackProps) {
  return <Box tone="body" textSize="sm" mt="1" preLine {...props} />;
}

export function CharacterDetailRow(props: ComponentProps<typeof Row>) {
  return <Row align="start" gap="3" py="1.5" textSize="sm" {...props} />;
}

export function CharacterDetailLabel(props: StackProps) {
  return (
    <Stack
      tone="body"
      layout="row"
      align="center"
      gap="2"
      noShrink
      className="min-h-6 w-36"
      {...props}
    />
  );
}

export function CharacterDetailValue(props: StackProps) {
  return (
    <Stack tone="strong" layout="row" align="center" grow minZero className="min-h-6" {...props} />
  );
}

export function CurrentCharacterCard(props: StackProps) {
  return (
    <Stack
      padding="4"
      layout="row"
      align="center"
      justify="center"
      mb="8"
      maxWidth="lg"
      mx="auto"
      {...props}
    />
  );
}

export function ChangeAiAgentColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="4" antialiased {...props} />;
}

export function ChangeAiAgentSection(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      mtMd="0"
      mt="1"
      className="md:absolute md:start-full md:top-1/2 md:ms-1.5 md:-translate-y-1/2"
      {...props}
    />
  );
}

export function CharacterCardDescription(props: StackProps) {
  return <Box tone="body" textSize="sm" mt="2" preLine {...props} />;
}

export function MappedRow(props: StackProps) {
  return (
    <CenteredRow
      mt="3"
      gapX="4"
      gapY="1.5"
      wrapItems
      className="empty:hidden"
      cursor="default"
      {...props}
    />
  );
}
