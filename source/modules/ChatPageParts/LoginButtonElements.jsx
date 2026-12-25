import { Button } from "../components/ui/Button.jsx";

export function LoginButtonFrame(props) {
  return (
    <Button
      layout="inlineCenter"
      fill="ink"
      rounded="lg"
      gap="2"
      padding="chip"
      noShrink
      position="relative"
      outlineOffset
      tone="white"
      h="9"
      w="auto"
      outlineColor="slate"
      {...props}
    />
  );
}
