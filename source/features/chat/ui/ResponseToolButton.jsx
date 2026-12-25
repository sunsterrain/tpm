import { IconButton } from "../../../shared/ui/IconButton.jsx";

export function ResponseToolButton(props) {
  return (
    <IconButton
      rounded="md"
      layout="rowCenter"
      transition="colors"
      padding="iconLg"
      box="9"
      hoverFill="blackGlass"
      {...props}
    />
  );
}
