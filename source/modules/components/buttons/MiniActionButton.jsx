import { ActionButton } from "../ui/ActionButton.jsx";

export function MiniActionButton(props) {
  return (
    <ActionButton
      gap="2"
      transition="colors"
      scale="xs"
      padding="mini"
      cursor="default"
      {...props}
    />
  );
}
