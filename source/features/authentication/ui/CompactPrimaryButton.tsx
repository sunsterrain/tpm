import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function CompactPrimaryButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="2"
      focusRing
      transition="colors"
      scale="sm"
      padding="cozy"
      disabledCursor
      {...props}
    />
  );
}
