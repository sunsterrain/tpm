import { Button } from "./Button.jsx";

// A button that looks like a link.
// Every other prop goes to Button.
export function LinkButton({ variant = "link", ...props }) {
  return <Button variant={variant} {...props} />;
}
