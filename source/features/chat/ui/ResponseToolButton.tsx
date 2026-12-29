import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function ResponseToolButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      padding="iconLg"
      {...props}
      className={joinClassNames(
        "rounded-md flex items-center justify-center transition-colors h-9 w-9 hover:bg-black/5 dark:hover:bg-white/20",
        props.className,
      )}
    />
  );
}
