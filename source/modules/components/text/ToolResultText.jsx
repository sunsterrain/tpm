import { Preformatted } from "../ui/Preformatted.jsx";

export function ToolResultText(props) {
  return (
    <Preformatted
      wrapText="keepAndWrap"
      scale="xs"
      rounded="md"
      scroll="x"
      className="p-2"
      {...props}
    />
  );
}
