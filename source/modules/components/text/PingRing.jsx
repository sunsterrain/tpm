import { Text } from "../ui/Text.jsx";

export function PingRing(props) {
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
