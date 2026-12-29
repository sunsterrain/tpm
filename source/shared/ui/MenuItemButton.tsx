import { joinClassNames } from "../utils/joinClassNames.ts";
import { Button, type ButtonProps } from "./Button.tsx";

// A full-width entry of a menu; `menuDanger` is the destructive one.
// Every other prop goes to Button.
export function MenuItemButton({
  variant = "menu",
  ...props
}: Omit<ButtonProps, "variant"> & { variant?: "menuDanger" | "menu" }) {
  return (
    <Button variant={variant} {...props} className={joinClassNames("w-full", props.className)} />
  );
}
