import { Stack } from "./Stack.jsx";
import { Preformatted } from "./Preformatted.jsx";

export function RawContentText(props) {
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

export function RawContentPreview({ rawContent, style }) {
  return (
    <Stack pb="6">
      <RawContentText style={style}>{rawContent}</RawContentText>
    </Stack>
  );
}
