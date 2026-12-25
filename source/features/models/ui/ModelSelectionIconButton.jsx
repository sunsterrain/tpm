import { IconButton } from "../../../shared/ui/IconButton.jsx";

export function ModelSelectionIconButton(props) {
  return (
    <IconButton
      variant="menu"
      rounded="lg"
      transition="colors"
      box="square"
      ringLine="slate"
      compactFrom="medium"
      outlineColor="blue"
      {...props}
    />
  );
}
