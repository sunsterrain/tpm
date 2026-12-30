import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ViewerDialogHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex items-center shrink-0 gap-2 px-3 pb-2 pt-[calc(env(safe-area-inset-top)+0.5rem)] sm:gap-3 sm:px-4",
        className,
      )}
      {...props}
    />
  );
}
