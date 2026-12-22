import { GenIcon } from "react-icons";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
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
      <pre
        style={style}
        className="mb-2 overflow-auto text-sm border border-gray-200 rounded bg-gray-100 p-4 dark:bg-zinc-800 dark:border-zinc-700"
      >
        {rawContent}
      </pre>
    </Stack>
  );
}
export { RawContentPreview };
