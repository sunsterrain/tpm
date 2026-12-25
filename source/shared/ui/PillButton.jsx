import { Button } from "./Button.jsx";

// A small fully rounded button.
// Every other prop goes to Button.
export function PillButton({
  variant = "outline",
  padding = "tight",
  ...props
}) {
  return (
    <Button
      rounded="full"
      scale="sm"
      weight="semibold"
      variant={variant}
      padding={padding}
      {...props}
    />
  );
}
