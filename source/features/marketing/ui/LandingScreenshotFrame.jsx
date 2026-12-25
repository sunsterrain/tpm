import { Stack } from "../../../shared/ui/Stack.jsx";

export function LandingScreenshotFrame(props) {
  return (
    <Stack
      layer="10"
      position="relative"
      extraClassName="aspect-[1420/1080]"
      fullWidth
      padding="2"
      {...props}
    />
  );
}
