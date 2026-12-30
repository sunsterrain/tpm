import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CodeOutput({ className, ...props }: ComponentProps<"pre">) {
  return (
    <pre
      className={joinClassNames(
        "text-xs whitespace-pre-wrap bg-slate-100 dark:bg-white/10 p-3 rounded-xl overflow-auto max-h-[400px]",
        className,
      )}
      {...props}
    />
  );
}
