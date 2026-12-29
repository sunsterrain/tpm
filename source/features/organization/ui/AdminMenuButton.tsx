import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function AdminMenuButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="row"
      fullWidth
      scale="sm"
      cursor="default"
      wrap="nowrap"
      noShrink
      {...props}
    />
  );
}
