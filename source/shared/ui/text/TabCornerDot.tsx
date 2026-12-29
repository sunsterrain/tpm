import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function TabCornerDot(props: TextProps) {
  return (
    <Text box="2" rounded="full" position="absolute" edges="end" className="top-4" {...props} />
  );
}
