import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function MethodFieldColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("shrink-0 w-full sm:w-40 space-y-2", className)} {...props} />
  );
}
