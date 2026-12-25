import { IconButton } from "../../../shared/ui/IconButton.jsx";

export function ConnectorToolButton(props) {
  return (
    <IconButton
      rounded="md"
      focusRing
      transition="colors"
      padding="icon"
      tone="grayFaint"
      focusRingColor="gray"
      {...props}
    />
  );
}
