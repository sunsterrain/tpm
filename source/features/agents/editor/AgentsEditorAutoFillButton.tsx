import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function AgentsEditorAutoFillButton(props: ButtonProps) {
  return (
    <Button
      variant="primaryFlat"
      weight="medium"
      layout="row"
      gap="1"
      scale="xs"
      padding="mini"
      wrap="nowrap"
      position="relative"
      {...props}
    />
  );
}
