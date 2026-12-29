import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function RegenerateTitleButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      {...props}
      className={joinClassNames(
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-transparent aspect-square rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 active:bg-slate-900/15 dark:active:bg-white/15 transition-colors flex items-center justify-center gap-1.5",
        props.className,
      )}
    />
  );
}
