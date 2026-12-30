import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function NarrowTableCell({ className, ...props }: ComponentProps<"td">) {
  return (
    <td
      className={joinClassNames(
        "whitespace-nowrap px-3 py-4 text-sm text-gray-500 w-[80px]",
        className,
      )}
      {...props}
    />
  );
}
