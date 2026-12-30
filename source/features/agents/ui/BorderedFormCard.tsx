import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BorderedFormCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "border border-gray-300 dark:border-gray-700 bg-white dark:bg-zinc-900 rounded-md p-4 shadow",
        className,
      )}
      {...props}
    />
  );
}
