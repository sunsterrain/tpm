import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function FailedMarkIcon({ className, ...props }: ComponentProps<typeof CloseIcon>) {
  return (
    <CloseIcon
      className={joinClassNames("text-red-600 dark:text-red-500 h-5 w-5 shrink-0", className)}
      {...props}
    />
  );
}
