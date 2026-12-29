import { Box } from "../../shared/ui/Box.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ImportNotice(props: StackProps) {
  return (
    <Stack
      tone="label"
      layout="row"
      align="start"
      gap="3"
      textSize="sm"
      className="sm:text-base"
      {...props}
    />
  );
}

export function ImportItemRow(props: ComponentProps<typeof Row>) {
  return (
    <Row gap="3" rounded="xl" bordered line="slate" fill="mist" padding="3" minZero {...props} />
  );
}

export function ImportItemCount(props: StackProps) {
  return <Box tone="strong" textSize="base" weight="semibold" tabular {...props} />;
}

export function WarningTriangleIconRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      gap="2"
      rounded="xl"
      className="bg-amber-50"
      padding="3"
      textSize="sm"
      extraClassName="text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
      {...props}
    />
  );
}

export function ImportDataSkippedChatToggle(props: TextProps) {
  return (
    <SummaryLine cursor="pointer" underlineOnHover className="max-w-[300px] mx-auto" {...props} />
  );
}
