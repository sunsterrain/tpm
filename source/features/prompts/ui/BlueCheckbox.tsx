import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BlueCheckbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      className={joinClassNames(
        "h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 me-2",
        className,
      )}
      {...props}
    />
  );
}
