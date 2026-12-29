import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ChatTitleText(props: TextProps) {
  return (
    <Text
      tone="strong"
      scale="sm"
      truncate
      className="max-w-[200px] [unicode-bidi:plaintext]"
      {...props}
    />
  );
}
