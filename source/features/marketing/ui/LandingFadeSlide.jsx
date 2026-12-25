import { Box } from "../../../shared/ui/Box.jsx";

export function LandingFadeSlide(props) {
  return (
    <Box
      position="absolute"
      rounded="2xl"
      mx="auto"
      overflow="hidden"
      fill="slatePlain"
      edges="all"
      transition="opacity"
      duration="300"
      className="aspect-[1420/1080]"
      {...props}
    />
  );
}
