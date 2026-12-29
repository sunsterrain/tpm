import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ConversationMenuButton(props: ButtonProps) {
  return (
    <Button
      menuFocus
      rounded="md"
      layout="row"
      fullWidth
      scale="sm"
      padding="slim"
      cursor="default"
      wrap="nowrap"
      noShrink
      tone="strong"
      group
      spaceX="2"
      {...props}
    />
  );
}
