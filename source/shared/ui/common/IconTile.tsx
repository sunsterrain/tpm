import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function IconTile({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}
