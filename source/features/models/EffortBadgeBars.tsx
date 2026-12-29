import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function EffortBadgeBars(props: TextProps) {
  return <InlineRow position="absolute" column className="bottom-0.5 end-0.5" {...props} />;
}
