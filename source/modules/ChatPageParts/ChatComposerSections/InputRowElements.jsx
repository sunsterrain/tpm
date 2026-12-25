import { Box } from "../../components/ui/Box.jsx";

export function EnterMessageTip(props) {
  return (
    <Box
      position="absolute"
      layer="100"
      className="up-down-animation -top-14 start-1/3"
      {...props}
    />
  );
}

export function EnterMessageTipBubble(props) {
  return (
    <Box
      position="relative"
      rounded="xl"
      px="5"
      py="3"
      tone="white"
      fill="accent"
      layer="50"
      {...props}
    />
  );
}

export function EnterMessageTipArrow(props) {
  return (
    <Box
      box="3"
      position="absolute"
      fill="accent"
      className="-bottom-1 left-1/2 -translate-x-1/2 transform rotate-45"
      {...props}
    />
  );
}
