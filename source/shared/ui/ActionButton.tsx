import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

type ActionButtonProps = Omit<ButtonProps, "variant" | "scale" | "padding"> & {
  variant?: "danger" | "primaryFlat" | "success" | "field" | "primary";
  scale?: "base" | "sm" | "xs";
  padding?: "compact" | "md" | "cozy" | "mini";
};

// The standard form and dialog button; `variant` picks primary, danger, success or the neutral `field`.
// Every other prop goes to Button.
export function ActionButton({
  variant = "primary",
  scale = "sm",
  padding = "md",
  ...props
}: ActionButtonProps) {
  return (
    <Button
      focusRing
      layout="inlineRow"
      rounded="md"
      weight="medium"
      variant={variant}
      scale={scale}
      padding={padding}
      {...props}
    />
  );
}
