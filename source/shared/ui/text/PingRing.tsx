import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function PingRing(props: TextProps) {
  return (
    <Text
      layout="inlineFlex"
      rounded="full"
      position="absolute"
      fullWidth
      opacity="dim"
      ping
      fullHeight
      {...props}
    />
  );
}
