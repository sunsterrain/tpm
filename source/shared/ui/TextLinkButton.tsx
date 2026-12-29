import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

// A button that looks like a blue link.
// Every other prop goes to Button, so spacing and size are props here too.
export function TextLinkButton(props: ButtonProps) {
  return <Button variant="textLink" {...props} />;
}
