import { Button } from "./Button.tsx";
import type { ButtonProps } from "./Button.tsx";

// A plain grey button with a hover background.
// Every other prop goes to Button, so spacing and size are props here too.
export function NeutralButton(props: ButtonProps) {
  return <Button variant="neutral" {...props} />;
}
