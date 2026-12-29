import { Stack } from "./Stack.tsx";
import { Preformatted } from "./Preformatted.tsx";
import type { TextProps } from "./Text.tsx";

export function RawContentText(props: TextProps) {
  return (
    <Preformatted
      fill="grayZinc"
      line="zinc"
      scale="sm"
      rounded="base"
      mb="2"
      padding="4"
      border
      scroll="auto"
      {...props}
    />
  );
}

interface RawContentPreviewProps {
  rawContent: string | undefined;
  style?: { height: string | undefined };
}

export function RawContentPreview({ rawContent, style }: RawContentPreviewProps) {
  return (
    <Stack pb="6">
      <RawContentText style={style}>{rawContent}</RawContentText>
    </Stack>
  );
}
