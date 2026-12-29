import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function OverflowCountChip(props: TextProps) {
  return (
    <Text
      layout="inlineFlex"
      alignItems="center"
      py="0.5"
      rounded="md"
      extraClassName="bg-slate-100 dark:bg-white/10"
      scale="xs"
      tone="soft"
      {...props}
    />
  );
}
