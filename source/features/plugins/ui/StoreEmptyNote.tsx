import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StoreEmptyNote({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "text-sm text-slate-500 dark:text-slate-400 p-2 text-center",
        className,
      )}
      {...props}
    />
  );
}
