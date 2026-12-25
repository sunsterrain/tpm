import { Box } from "../ui/Box.jsx";

export function TwoLineDescription(props) {
  return (
    <Box tone="soft" textSize="xs" weight="normal" lineClamp="2" {...props} />
  );
}
