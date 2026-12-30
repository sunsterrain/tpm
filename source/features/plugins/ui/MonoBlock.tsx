import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function MonoBlock({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "font-mono bg-gray-100 dark:bg-slate-700 p-2 rounded-md text-sm",
        className,
      )}
      {...props}
    />
  );
}
