import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ResponsiveFormRow({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "flex flex-col sm:flex-row items-stretch sm:items-end gap-3",
        className,
      )}
      {...props}
    />
  );
}
