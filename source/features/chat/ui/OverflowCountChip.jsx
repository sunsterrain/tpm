import { Text } from "../../../shared/ui/Text.jsx";

export function OverflowCountChip(props) {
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
