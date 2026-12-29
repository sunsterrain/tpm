import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

type PillButtonProps = Omit<ButtonProps, "variant" | "padding"> & {
  variant?: "menu" | "outline" | "card";
  padding?: "md" | "tight";
};

// A small fully rounded button.
// Every other prop goes to Button.
export function PillButton({ variant = "outline", padding = "tight", ...props }: PillButtonProps) {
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
