import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function TypingMindCloudColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="between"
      gap="2"
      position="relative"
      padding="8"
      gapSm="8"
      fullHeight
      tone="white"
      className="bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

export function TypingMindCloudHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading scale="xl" weight="semibold" tracking="wide" layout="rowStart" gap="2" {...props} />
  );
}
