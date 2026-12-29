import { Preformatted } from "../../../shared/ui/Preformatted.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ToolResultText(props: TextProps) {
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
