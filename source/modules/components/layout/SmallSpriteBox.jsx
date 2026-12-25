import { Stack } from "../ui/Stack.jsx";

export function SmallSpriteBox(props) {
  return (
    <Stack
      className="w-[20px]"
      squareAspect
      rounded="md"
      overflow="hidden"
      {...props}
    />
  );
}
