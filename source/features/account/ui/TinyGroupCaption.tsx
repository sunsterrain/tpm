import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TinyGroupCaption({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames(
        "text-slate-500 dark:text-slate-400 font-medium text-[10px] tracking-tight",
        className,
      )}
      {...props}
    />
  );
}
