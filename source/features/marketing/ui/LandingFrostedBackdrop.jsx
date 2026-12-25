import { Box } from "../../../shared/ui/Box.jsx";

export function LandingFrostedBackdrop(props) {
  return (
    <Box
      fullWidth
      position="absolute"
      fullHeight
      fill="whiteGlassStrong"
      edges="all"
      className="-z-0 aspect-[1420/1080]"
      {...props}
    />
  );
}
