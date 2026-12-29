import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function PinActionButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      {...props}
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg inline-flex items-center justify-center transition-colors focus-visible:outline-offset-2",
        props.className,
      )}
    />
  );
}
