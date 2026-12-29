import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function RegenerateTitleButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      fadedWhenDisabled
      blockedWhenDisabled
      disabledFill="clear"
      box="square"
      rounded="lg"
      extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15"
      transition="colors"
      layout="rowCenter"
      gap="1.5"
      {...props}
    />
  );
}
