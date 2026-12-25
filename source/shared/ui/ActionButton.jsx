import { Button } from "./Button.jsx";

// The standard form and dialog button; `variant` picks primary, danger, success or the neutral `field`.
// Every other prop goes to Button.
export function ActionButton({
  variant = "primary",
  scale = "sm",
  padding = "md",
  ...props
}) {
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
