import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function SelectionActionButton(props: ButtonProps) {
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
