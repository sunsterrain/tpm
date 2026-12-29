import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function PrimaryPillButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      rounded="full"
      weight="semibold"
      layout="inlineRow"
      gap="2"
      focusRing
      scale="base"
      padding="md"
      {...props}
    />
  );
}
