import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function RemindUnsyncedChatsDismissButton(props: ButtonProps) {
  return (
    <Button
      cursor="default"
      tone="whiteFaint"
      className="hover:text-red-500"
      transition="all"
      layout="rowCenter"
      noShrink
      {...props}
    />
  );
}
