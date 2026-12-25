import { Stack } from "../ui/Stack.jsx";

export function LandingSquareFigure(props) {
  return (
    <Stack
      className="max-w-[450px]"
      fullWidth
      mx="auto"
      squareAspect
      noShrink
      {...props}
    />
  );
}
