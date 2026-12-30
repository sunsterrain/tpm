import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function GuideIconLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={joinClassNames(
        "text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 shrink-0 transition-colors",
        className,
      )}
      {...props}
    />
  );
}
