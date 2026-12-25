import { Button } from "../../../shared/ui/Button.jsx";

export function SelectionActionButton(props) {
  return (
    <Button
      variant="soft"
      focusOutline="blue"
      layout="row"
      padding="listRow"
      rounded="lg"
      gap="1.5"
      transition="colors"
      touch
      className="min-h-8"
      {...props}
    />
  );
}
