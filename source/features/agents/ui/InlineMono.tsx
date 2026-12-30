import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function InlineMono({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "font-mono text-xs bg-gray-100 dark:bg-zinc-700 px-1 rounded",
        className,
      )}
      {...props}
    />
  );
}
