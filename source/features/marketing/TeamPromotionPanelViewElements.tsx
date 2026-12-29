import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function TeamCustomersBand(props: StackProps) {
  return <Stack position="relative" py="8" pyMd="10" overflow="hidden" {...props} />;
}

export function TeamCustomersColumn(props: StackProps) {
  return (
    <Column
      maxWidth="5xl"
      mx="auto"
      extraClassName="md:flex-row"
      align="center"
      gap="6"
      gapMd="10"
      px="4"
      pxSm="6"
      {...props}
    />
  );
}

export function TeamCustomersCount(props: StackProps) {
  return <Box noShrink textAlign="center" tone="white" className="md:text-start" {...props} />;
}

export function TeamCustomersText(props: TextProps) {
  return (
    <Paragraph
      scale="xs"
      className="sm:text-sm"
      weight="medium"
      extraClassName="leading-snug"
      {...props}
    />
  );
}

export function TeamLogoStrip(props: StackProps) {
  return (
    <Stack
      position="relative"
      grow
      fullWidth
      overflow="hidden"
      className="marquee-mask"
      {...props}
    />
  );
}
