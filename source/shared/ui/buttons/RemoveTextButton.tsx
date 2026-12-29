import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function RemoveTextButton(props: ButtonProps) {
  return <Button tone="danger" hoverTone="dangerSoft" scale="sm" focusOutline="none" {...props} />;
}
