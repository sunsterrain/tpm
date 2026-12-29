import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MemoryColumn(props: StackProps) {
  return <Column fullWidth className="min-h-full" px="6" pt="6" pb="6" {...props} />;
}

export function MemoriesIntroduction(props: StackProps) {
  return <Box textSize="sm" mt="2" tone="captionGray" maxWidth="2xl" {...props} />;
}

export function EmptyMemoriesColumn(props: StackProps) {
  return (
    <Column
      fullWidth
      growWide
      align="center"
      justify="center"
      textAlign="center"
      px="4"
      py="10"
      {...props}
    />
  );
}

export function MemoryBookmarkTile(props: StackProps) {
  return (
    <Stack
      tone="link"
      fill="blue"
      layout="row"
      align="center"
      justify="center"
      rounded="3xl"
      w="20"
      className="h-20"
      {...props}
    />
  );
}

export function GiveYourAiAMemoryHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} mt="5" scale="xl" weight="semibold" {...props} />;
}

export function MemoriesExplanation(props: TextProps) {
  return <Paragraph mt="2" maxWidth="lg" scale="sm" tone="body" {...props} />;
}

export function EnableMemoryCard(props: StackProps) {
  return (
    <Box line="slate" textAlign="center" pt="5" borderTop className="@[600px]:pt-6" {...props} />
  );
}
