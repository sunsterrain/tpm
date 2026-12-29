import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function DynamicContextEndpointEditButton(props: ButtonProps) {
  return (
    <Button
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      hoverFill="glassFaint"
      gap="3"
      py="3"
      {...props}
    />
  );
}
