import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function AddParameterButton({ className, ...props }: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      className={joinClassNames(
        "rounded-md font-medium inline-flex items-center gap-1.5 transition-colors text-sm px-2.5 py-1.5 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20",
        className,
      )}
      {...props}
    />
  );
}
