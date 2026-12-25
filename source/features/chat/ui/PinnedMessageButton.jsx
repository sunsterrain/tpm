import { Button } from "../../../shared/ui/Button.jsx";

export function PinnedMessageButton(props) {
  return (
    <Button
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      box="9"
      outlineOffset
      group
      {...props}
    />
  );
}
