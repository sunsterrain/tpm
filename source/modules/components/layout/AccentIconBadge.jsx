import { Box } from "../ui/Box.jsx";

export function AccentIconBadge(props) {
  return (
    <Box
      padding="1.5"
      rounded="full"
      tone="white"
      fill="accent"
      fitHeight
      {...props}
    />
  );
}
