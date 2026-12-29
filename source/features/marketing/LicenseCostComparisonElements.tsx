import { Box } from "../../shared/ui/Box.tsx";
import { List } from "../../shared/ui/List.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ComparisonColumnHeading(props: StackProps) {
  return (
    <Box
      tone="bodyLight"
      textSize="sm"
      weight="semibold"
      px="5"
      py="4"
      className="col-span-3"
      {...props}
    />
  );
}

export function TypingMindRow(props: ComponentProps<typeof Row>) {
  return <Row gap="2" mx="auto" px="5" py="4" {...props} />;
}

export function OtherPlansHeading(props: StackProps) {
  return (
    <Stack
      mx="auto"
      className="col-span-4"
      px="5"
      py="4"
      textSize="base"
      weight="semibold"
      {...props}
    />
  );
}

export function ComparisonTableCard(props: StackProps) {
  return <Stack overflow="hidden" rounded="2xl" bordered line="glass" {...props} />;
}

export function ComparisonFeatureLabel(props: StackProps) {
  return <Stack textSize="sm" weight="semibold" px="5" py="4" {...props} />;
}

export function ComparisonHighlight(props: StackProps) {
  return (
    <Box
      position="absolute"
      rounded="2xl"
      line="blue"
      edges="row"
      clickThrough
      sideLine="thick"
      className="start-[25%] w-[41.6667%]"
      {...props}
    />
  );
}

export function TypingMindList(props: StackProps) {
  return <List line="glass" rounded="2xl" overflow="hidden" bordered from="onlyPhone" {...props} />;
}

export function TypingMindCard(props: StackProps) {
  return (
    <Box
      space="2"
      padding="3"
      rounded="2xl"
      line="blueStrong"
      sideLine="thick"
      className="dark:border-blue-400"
      {...props}
    />
  );
}

export function OtherPlansRow(props: ComponentProps<typeof Row>) {
  return <Row gap="1.5" textSize="base" weight="semibold" tone="label" {...props} />;
}
