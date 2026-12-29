import { Button } from "../../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";

export function ToolUseErrorButton(props: ButtonProps) {
  return (
    <Button noShrink tone="error" hoverTone="danger" className="dark:text-red-400" {...props} />
  );
}
