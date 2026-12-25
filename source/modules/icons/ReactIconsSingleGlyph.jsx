import { GenIcon } from "react-icons";
import { Stack } from "../components/ui/Stack.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";
export function ReactIconsSingleGlyph(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      fill: "currentColor",
      viewBox: "0 0 16 16",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M2 2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm12-1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M13 4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z",
        },
        child: [],
      },
    ],
  })(props);
}
function RawContentPreview({ rawContent, style }) {
  return (
    <Stack pb="6">
      <Preformatted
        style={style}
        fill="grayZinc"
        line="zinc"
        scale="sm"
        rounded="base"
        mb="2"
        padding="4"
        border
        scroll="auto"
      >
        {rawContent}
      </Preformatted>
    </Stack>
  );
}
export { RawContentPreview };
