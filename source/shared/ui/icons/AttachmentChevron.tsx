import { ChevronRightIcon } from "../../icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function AttachmentChevron({
  className,
  ...props
}: ComponentProps<typeof ChevronRightIcon>) {
  return (
    <ChevronRightIcon
      className={joinClassNames("h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500", className)}
      {...props}
    />
  );
}
