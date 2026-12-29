import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function SelectionCountBadge(props: TextProps) {
  return (
    <Text
      layout="row"
      fill="slateGlassStrong"
      scale="sm"
      rounded="full"
      px="1.5"
      justify="center"
      className="min-w-5 group-disabled:text-neutral-200 h-5 dark:group-disabled:text-neutral-400"
      {...props}
    />
  );
}
