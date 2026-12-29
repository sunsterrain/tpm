import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function MultiResponseReplyButtonFrame(props: ButtonProps) {
  return (
    <Button
      weight="semibold"
      layout="inlineRow"
      gap="2"
      scale="sm"
      disabledCursor
      tone="captionGray"
      fadedWhenDisabled
      justify="start"
      underlineOnHover
      className="disabled:hover:no-underline"
      {...props}
    />
  );
}
