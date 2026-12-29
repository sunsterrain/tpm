import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ListeningColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="4" fullWidth padding="2" {...props} />;
}

export function ListeningCard(props: StackProps) {
  return <Box padding="4" textSize="lg" tone="captionGray" className="font-light" {...props} />;
}

export function RecorderButtonFrame(props: StackProps) {
  return <Stack textAlign="center" my="2" position="relative" isolate padding="1" {...props} />;
}

export function RecorderLevelRing(props: ComponentProps<"svg">) {
  return <svg className="w-full h-full absolute top-0 start-0 z-[-1] text-red-500" {...props} />;
}

export function RecorderHint(props: StackProps) {
  return <Stack tone="captionGray" textSize="sm" padding="4" textAlign="center" {...props} />;
}

export function TranscribingRow(props: StackProps) {
  return (
    <CenteredRow
      tone="captionGray"
      textSize="lg"
      extraClassName="font-light"
      padding="4"
      gap="2"
      {...props}
    />
  );
}

export function TranscriptBox(props: StackProps) {
  return (
    <Stack
      textAlign="start"
      py="2"
      px="4"
      fill="grayMist"
      rounded="md"
      extraClassName="max-w-lg"
      {...props}
    />
  );
}

export function WhisperRecorderFrame(props: TextProps) {
  return (
    <Anchor
      layout="row"
      tone="accentLight"
      cursor="pointer"
      underlineOnHover
      className="disabled:no-underline disabled:cursor-default space-x-1"
      {...props}
    />
  );
}
