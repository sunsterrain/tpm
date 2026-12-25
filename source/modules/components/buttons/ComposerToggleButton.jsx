import { Button } from "../ui/Button.jsx";

export function ComposerToggleButton(props) {
  return (
    <Button
      layout="inlineCenter"
      mutedWhenDisabled
      box="9"
      rounded="lg"
      gap="1.5"
      position="relative"
      outlineColor="blue"
      {...props}
    />
  );
}
