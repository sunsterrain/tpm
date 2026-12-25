import { Button } from "./Button.jsx";

// A full-width entry of a menu; `menuDanger` is the destructive one.
// Every other prop goes to Button.
export function MenuItemButton({ variant = "menu", ...props }) {
  return <Button fullWidth variant={variant} {...props} />;
}
