import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function PreviewSectionButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      layout="row"
      gap="1.5"
      scale="base"
      padding="slim"
      align="start"
      tone="strong"
      {...props}
    />
  );
}
