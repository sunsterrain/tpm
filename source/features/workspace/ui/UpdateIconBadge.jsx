import { InlineRow } from "../../../shared/ui/InlineRow.jsx";

export function UpdateIconBadge(props) {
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
