import { Box } from "../../../../shared/ui/Box.tsx";
import { LoadingSpinner } from "../../../../shared/icons/LoadingSpinner.tsx";
import { MagicWandIcon } from "../../../../shared/icons/MagicWandIcon.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { SvgIconProps } from "../../../../shared/ui/SvgIcon.tsx";
import type { ComponentProps } from "react";

export function ConnectedAccountNote(props: StackProps) {
  return (
    <Box
      textSize="xs"
      textAlign="start"
      px="2"
      tone="captionGray"
      fill="white"
      italic
      className="ps-[56px] dark:bg-gray-950 [box-shadow:--shadow] dark:[box-shadow:--shadow-dark]"
      {...props}
    />
  );
}

export function SummarizingSpinner(props: SvgIconProps) {
  return (
    <LoadingSpinner
      className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500"
      {...props}
    />
  );
}

export function ContextSummaryIcon(props: ComponentProps<typeof MagicWandIcon>) {
  return (
    <MagicWandIcon
      className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500"
      {...props}
    />
  );
}

export function ContextSummaryHeading(props: StackProps) {
  return (
    <Box
      padding="2"
      rounded="md"
      textSize="xs"
      mt="2"
      mx="2"
      bordered
      tone="captionGray"
      line="light"
      fill="grayFaint"
      italic
      className="dark:bg-gray-800 dark:border-zinc-600"
      {...props}
    />
  );
}

export function ContextSummaryText(props: StackProps) {
  return (
    <Box tone="grayMuted" padding="4" textSize="xs" textAlign="start" mt="2" preLine {...props} />
  );
}

export function MessageBlocksColumn(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="start"
      justify="start"
      gap="2"
      fullWidth
      mb="2"
      mt="1"
      {...props}
    />
  );
}

export function UnsupportedContentTypeCard(props: StackProps) {
  return (
    <Box
      fill="grayLight"
      padding="2"
      rounded="md"
      textSize="xs"
      my="2"
      fitWidth
      tone="captionGray"
      italic
      {...props}
    />
  );
}
