import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function UpdateIconBadge(props: TextProps) {
  return (
    <InlineRow
      tone="soft"
      rounded="full"
      fill="slateGlassFaint"
      box="10"
      justify="center"
      {...props}
    />
  );
}
