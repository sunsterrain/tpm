import { Box } from "../../../shared/ui/Box.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function QueueCard(props: StackProps) {
  return (
    <Box
      fill="grayDim"
      space="2"
      padding="4"
      rounded="md"
      shadow="md"
      className="dark:text-gray-200 text-gray-900 max-w-[200px]"
      {...props}
    />
  );
}

export function QueueRow(props: ComponentProps<typeof Row>) {
  return <Row weight="semibold" justify="start" gap="2" tone="captionGray" {...props} />;
}

export function QueuedMessage(props: StackProps) {
  return (
    <Box
      line="gray"
      rounded="base"
      textSize="sm"
      my="1"
      px="2"
      py="1"
      bordered
      truncate
      fill="white"
      className="dark:bg-gray-900"
      {...props}
    />
  );
}
