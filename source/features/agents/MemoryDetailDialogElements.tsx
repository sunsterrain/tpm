import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MemoryDialogTitle(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="lg"
      weight="semibold"
      className="leading-snug"
      tone="strong"
      {...props}
    />
  );
}

export function MemoryUpdatedRow(props: StackProps) {
  return <WrappingRow mt="2" align="center" gapX="2" gapY="1" {...props} />;
}

export function MemoryDialogBody(props: StackProps) {
  return (
    <Stack
      rounded="xl"
      mt="4"
      px="4"
      py="3"
      overflow="yAuto"
      scrollbar
      fill="mist"
      className="max-h-[50vh]"
      {...props}
    />
  );
}

export function MemoryDetailText(props: TextProps) {
  return <Paragraph tone="ink" scale="sm" leading="relaxed" preLine {...props} />;
}
