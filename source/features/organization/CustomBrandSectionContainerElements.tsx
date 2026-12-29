import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function BrandNameSection(props: StackProps) {
  return (
    <Stack
      tone="black"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      weight="semibold"
      className="text-4xl sm:text-5xl"
      {...props}
    />
  );
}

export function BrandTaglineCard(props: StackProps) {
  return (
    <Box
      tone="black"
      textSize="base"
      textAlign="center"
      my="4"
      className="font-light sm:text-xl sm:my-6"
      {...props}
    />
  );
}
