import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function FeatureCardFrame(props: StackProps) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      bordered
      group
      fill="white"
      transition="all"
      {...props}
    />
  );
}

export function FeatureCardContent(props: StackProps) {
  return (
    <Column
      position="relative"
      layer="10"
      fullHeight
      extraClassName="bg-white"
      rounded="2xl"
      {...props}
    />
  );
}
