import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function SelectedOptionMark(props: TextProps) {
  return (
    <Text
      layout="row"
      tone="accent"
      position="absolute"
      edges="row"
      pe="2"
      insetTo="end"
      className="dark:text-blue-500"
      {...props}
    />
  );
}
