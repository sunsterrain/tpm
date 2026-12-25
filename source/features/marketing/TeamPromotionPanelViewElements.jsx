import { Box } from "../../shared/ui/Box.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function TeamCustomersBand(props) {
  return (
    <Stack position="relative" py="8" pyMd="10" overflow="hidden" {...props} />
  );
}

export function TeamCustomersColumn(props) {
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

export function TeamCustomersCount(props) {
  return (
    <Box
      noShrink
      textAlign="center"
      tone="white"
      className="md:text-start"
      {...props}
    />
  );
}

export function TeamCustomersText(props) {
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

export function TeamLogoStrip(props) {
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
