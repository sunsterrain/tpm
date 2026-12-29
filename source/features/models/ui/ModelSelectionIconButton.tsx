import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function ModelSelectionIconButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      {...props}
      className={joinClassNames(
        "rounded-lg transition-colors aspect-square ring-1 ring-slate-400 dark:ring-slate-600 md:p-1 md:rounded-md focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}
