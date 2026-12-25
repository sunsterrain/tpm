import { IconButton } from "../../../shared/ui/IconButton.jsx";

export function PinActionButton(props) {
  return (
    <IconButton
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      transition="colors"
      outlineOffset
      {...props}
    />
  );
}
