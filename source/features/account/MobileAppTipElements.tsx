import { Box } from "../../shared/ui/Box.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function GetTheMobileAppCard(props: StackProps) {
  return (
    <Box
      toast="slideUp"
      position="fixed"
      padding="4"
      rounded="xl"
      bordered
      line="light"
      fill="white"
      layer="100"
      shadow="lg"
      maxWidth="md"
      duration="300"
      {...props}
    />
  );
}

export function TypingmindComMobileRow(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      fill="grayMist"
      rounded="lg"
      px="4"
      py="2"
      gap="2"
      extraClassName="text-gray-800"
      {...props}
    />
  );
}
