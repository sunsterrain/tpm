import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function CanvasRewriteOptionButton(props: ButtonProps) {
  return (
    <Button
      rounded="sm"
      weight="normal"
      layout="rowBetween"
      gap="2"
      fullWidth
      scale="sm"
      padding="chip"
      align="start"
      cursor="pointer"
      wrap="nowrap"
      focusRow="gray"
      py="1.5"
      {...props}
    />
  );
}
