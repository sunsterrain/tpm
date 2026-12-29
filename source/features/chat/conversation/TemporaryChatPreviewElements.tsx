import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function TemporaryChatText(props: TextProps) {
  return (
    <Text
      tone="white"
      className="bg-slate-900"
      px="2.5"
      py="1.5"
      rounded="full"
      scale="xs"
      weight="medium"
      {...props}
    />
  );
}

export function TemporarySkeletonLine(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkSoft" w="2/3" className="h-2.5" {...props} />;
}

export function TemporarySkeletonFaint(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkFaint" className="w-3/4 h-2.5" {...props} />;
}
