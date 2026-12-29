import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function SquareToolbarButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      rounded="xl"
      layout="rowCenter"
      transition="colors"
      box="square"
      noShrink
      h="10"
      {...props}
    />
  );
}
