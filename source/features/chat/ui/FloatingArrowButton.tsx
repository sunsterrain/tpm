import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function FloatingArrowButton(props: ButtonProps) {
  return (
    <Button
      variant="floating"
      layout="rowCenter"
      box="10"
      rounded="full"
      transition="all"
      layer="10"
      clickable
      {...props}
    />
  );
}
