import { Box } from "../ui/Box.jsx";

export function FieldLeadingOverlay(props) {
  return (
    <Box
      insetTo="middle"
      position="absolute"
      clickThrough
      ps="0.5"
      edge="start2"
      className="transform"
      {...props}
    />
  );
}
