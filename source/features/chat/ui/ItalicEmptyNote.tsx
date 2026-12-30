import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ItalicEmptyNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-center text-slate-500 dark:text-slate-400 px-4 pb-4 pt-1 italic text-sm",
        className,
      )}
      {...props}
    />
  );
}
