import { Box } from "../Box.jsx";

export function PingingDot(props) {
  return (
    <Box
      box="2"
      rounded="full"
      fill="dot"
      className="animate-ping"
      {...props}
    />
  );
}
