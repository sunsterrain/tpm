import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function KnowledgeBaseHeading(props: ComponentProps<typeof Heading>) {
  return <Heading scale="xl3" weight="bold" layout="rowStart" gap="2" {...props} />;
}

export function CloudLoginPrompt(props: StackProps) {
  return <Stack my="4" mb="2" textSize="sm" weight="medium" {...props} />;
}

export function KnowledgeBaseDemoFrame(props: StackProps) {
  return (
    <Box
      line="slate"
      rounded="2xl"
      mx="auto"
      overflow="hidden"
      bordered
      className="w-[250px] @[400px]:w-[320px] aspect-[756/226]"
      {...props}
    />
  );
}

export function GoToAgentsPageColumn(props: StackProps) {
  return (
    <Column
      borderTop
      line="slate"
      pt="5"
      extraClassName="sm:pt-7"
      textAlign="center"
      align="center"
      justify="center"
      gap="2"
      gapSm="4"
      {...props}
    />
  );
}
