import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function VisibilityLoadingText(props: TextProps) {
  return (
    <Text
      tone="grayMuted"
      layout="inlineRow"
      ms="1"
      className="group-open:hidden sm:ms-2"
      {...props}
    />
  );
}
