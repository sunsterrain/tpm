import { Box } from "../../../shared/ui/Box.jsx";

export function GaugeEndMark(props) {
  return (
    <Box
      edges="topStart"
      fullWidth
      position="absolute"
      fill="dot"
      insetTo="bottom"
      className="h-4"
      {...props}
    />
  );
}
