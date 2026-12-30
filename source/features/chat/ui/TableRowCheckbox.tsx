import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TableRowCheckbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={joinClassNames(
        "absolute start-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500",
        className,
      )}
      {...props}
    />
  );
}
