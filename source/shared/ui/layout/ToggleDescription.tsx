import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ToggleDescription({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("w-full text-xs text-gray-500 ms-2", className)} {...props} />
  );
}
