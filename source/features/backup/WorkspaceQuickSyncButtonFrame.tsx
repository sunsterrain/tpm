import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function WorkspaceQuickSyncButtonFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      box="8"
      cursor="default"
      tone="whiteMuted"
      hoverFill="white"
      hoverTone="white"
      className="transition"
      {...props}
    />
  );
}
