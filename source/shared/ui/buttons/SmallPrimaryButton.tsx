import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function SmallPrimaryButton(props: ButtonProps) {
  return (
    <Button
      variant="primary"
      rounded="md"
      weight="medium"
      layout="rowCenter"
      gap="2"
      focusRing
      scale="sm"
      {...props}
    />
  );
}
