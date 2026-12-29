import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function HistoryDateText(props: TextProps) {
  return (
    <Text
      antialiased
      className="min-w-none sm:min-w-[240px]"
      scale="xs"
      layout="center"
      px="2"
      extraClassName="leading-[18px]"
      tone="body"
      {...props}
    />
  );
}
