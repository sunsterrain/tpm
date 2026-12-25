import { IconButton } from "../../components/ui/IconButton.jsx";

export function LayoutSwitcherOption(props) {
  return (
    <IconButton
      rounded="md"
      transition="colors"
      padding="icon"
      box="square"
      {...props}
    />
  );
}
