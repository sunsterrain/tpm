import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

type LinkButtonProps = Omit<ButtonProps, "variant"> & {
  variant?: "linkSoft" | "link" | "linkAuto" | "linkHover" | "linkMuted";
};

// A button that looks like a link.
// Every other prop goes to Button.
export function LinkButton({ variant = "link", ...props }: LinkButtonProps) {
  return <Button variant={variant} {...props} />;
}
