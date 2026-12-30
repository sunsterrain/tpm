import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function RedFieldError({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("mt-1.5 text-sm text-red-600 dark:text-red-400", className)}
      {...props}
    />
  );
}
