import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function InstalledMark({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "text-green-600 dark:text-green-400 flex items-center justify-center gap-2",
        className,
      )}
      {...props}
    />
  );
}
